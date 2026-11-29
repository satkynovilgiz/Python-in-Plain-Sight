export const attendanceWeek = [2, 3, 0, 5, 4, 0, 6];

export const weekExample = `import numpy as np

attendance = ${JSON.stringify(attendanceWeek)}
total = 0
for count in attendance:
    total += count
print(total)

counts = np.array(attendance, dtype=np.int64)
print(counts.sum())`;

export const multiplicationExample = `import numpy as np

print([2, 3] * 2)
print((np.array([2, 3], dtype=np.int64) * 2).tolist())`;
