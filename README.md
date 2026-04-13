# Discriminated Unions Demo

## Project Goal

This project demonstrates how to model a real-world state machine in TypeScript using discriminated unions. It uses a `Payment` flow with explicit states (`initiated`, `processing`, `failed`, `succeeded`) so each state can carry its own required data safely.

## Purpose

The purpose of this demo is to show how discriminated unions improve type safety and code clarity by:

- Making invalid state/data combinations impossible at compile time
- Enabling safe narrowing in `switch` statements based on a shared discriminator (`paymentStatus`)
- Encouraging maintainable, predictable handling of business logic for each state. In short, this demonstration is a learning reference for writing safer TypeScript when data can exist in multiple variants.
