# Runlith

A cross-platform run tracking app with an AI coach, built with Expo and React Native.

## Features

GPS and step-based workout tracking, heart-rate zones, weekly progress, achievements, a training journey, day plans, an AI coach, onboarding and premium features.

## Stack

Expo (Expo Router), React Native, TypeScript, Skia, Reanimated, Supabase (auth and data), Groq (Llama 3.3), RevenueCat, PostHog.

## Screenshot

![Runlith](screenshot.png)

## Run it

> API keys are not included. Copy the example env file (or create `.env`) and add your own.

```bash
npm install
npx expo run:ios    # or run:android
```

Set `EXPO_PUBLIC_GROQ_API_KEY` and the Supabase, RevenueCat and PostHog values. The database schema is in `supabase_schema.sql`.
