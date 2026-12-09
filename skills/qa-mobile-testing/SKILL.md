---
name: qa-mobile-testing
description: Test Android and iOS mobile apps thoroughly across lifecycle interruptions, permission denials, offline/flaky networks, screen sizes, and accessibility.
---
# QA Mobile Testing

Use this skill when designing or automating QA for Android, iOS, Flutter, or React Native apps.

## Mobile-Specific Test Matrix
1. **App Lifecycle**: Background -> foreground resume, process death & state restoration, incoming phone call/notification interruption, split-screen / PiP.
2. **Permissions**: Grant, deny once, "Don't ask again" / permanent deny -> verify graceful fallback and Settings deep-link.
3. **Network Transitions**: Wi-Fi <-> Cellular switch mid-request, airplane mode offline queue, high-latency 3G, captive portal HTML response.
4. **Device & Display**: Small screen vs tablet, Dark Mode, 200% font scale (text clipping/overlap), RTL layout, screen rotation.
5. **Resource Pressure**: Low battery mode, low storage, cold start latency, memory leak on repeated screen navigation.
