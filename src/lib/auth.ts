import { makeRedirectUri } from 'expo-auth-session';
import * as QueryParams from 'expo-auth-session/build/QueryParams';
import * as WebBrowser from 'expo-web-browser';
import * as Linking from 'expo-linking';
import { supabase } from './supabase';

WebBrowser.maybeCompleteAuthSession(); // Required for web browser to work correctly

export const performGoogleLogin = async () => {
  try {
    const redirectTo = makeRedirectUri();
    console.log('--- SUPABASE REDIRECT URI ---', redirectTo);
    
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo,
        skipBrowserRedirect: true, // We will handle the browser ourselves
      },
    });

    if (error) throw error;
    if (!data.url) throw new Error("No URL returned from Supabase");

    console.log('--- SUPABASE OAUTH URL ---', data.url);

    const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo, {
      showInRecents: true,
    });

    if (result.type === 'success') {
      const { params, errorCode } = QueryParams.getQueryParams(result.url);

      if (errorCode) throw new Error(errorCode);

      const { access_token, refresh_token } = params;

      if (!access_token) return;

      const { data: sessionData, error: sessionError } = await supabase.auth.setSession({
        access_token,
        refresh_token: refresh_token || '',
      });

      if (sessionError) throw sessionError;
      
      return sessionData;
    }
  } catch (error) {
    console.error('Google Auth Error:', error);
    throw error;
  }
};
