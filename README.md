JS-Assignment

Student: Devvrat Kandpal
SAU/FET/BTECH(CSE)/2025/076 

----------------------------------------

Q1: Digit Gatekeeper

Logic: Count numbers in [L,R] divisible by K, no digit 0, digit sum prime.

Steps:
- Loop x from L to R
- Check x % K === 0
- Check !x.toString().includes('0')
- Sum digits, check prime (factors up to sqrt sum)

Time: O((R-L) * log R) | Space: O(log R)

----------------------------------------

Q2: Roll-Seed Lock

Logic: Apply transformation 3 times, check if result is 3-digit with middle digit = seed.

Steps:
- Repeat 3 times: even -> current/2 + seed, odd -> current*3 - seed
- Check 100 <= result <= 999
- Get middle digit: Math.floor(result/10) % 10
- Compare with seed

Time: O(1) | Space: O(1)

----------------------------------------

Q3: Mirror Corridor

Logic: Find smallest X (0 to 100000) where N+X is palindrome and divisible by K.

Steps:
- Loop X from 0 to 100000
- candidate = N + X
- Check candidate % K === 0
- Check palindrome: string === reversed string
- Return first X, else -1

Time: O(L * log N) | Space: O(log N)

----------------------------------------

Q4: Fare Calculator

Logic: Apply fare rules in sequence, round up to nearest multiple of 5.

Steps:
- fare = base + 7 * distance
- if minutesLate > 15: fare += 20
- if distance > 10: fare += Math.floor(fare * 0.1)
- if seed odd: fare -= seed else: fare += seed
- fare = Math.ceil(fare/5) * 5

Time: O(1) | Space: O(1)

----------------------------------------

Q5: Skipping Numbers

Logic: Find smallest m where sum of numbers (skipping multiples of seed+2) >= N.

Steps:
- divisor = seed + 2
- while sum < N: m++; if m % divisor != 0: sum += m
- Output m and sum

Time: O(m) | Space: O(1)

----------------------------------------

Q6: Contest Score Judge

Logic: Calculate score, apply rules, determine PASS/FAIL.

Steps:
- score = 3a + b - 2c
- if score < 0: score = 0
- if a+b+c > 50: score -= 10
- if score >= 60: PASS else FAIL

Time: O(1) | Space: O(1)

----------------------------------------


Repository: https://github.com/Devvrat-Kandpal/JS-Assignment