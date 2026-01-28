"""
Data augmentation script to generate synthetic crop data for different districts in Telangana.
This helps the model learn to recommend different crops based on location and environmental factors.
"""
import pandas as pd
import numpy as np
import os

# Set random seed for reproducibility
np.random.seed(42)

# Define crop characteristics for different districts
# Format: crop -> (N_range, P_range, K_range, temp_range, humidity_range, ph_range, rainfall_range)
crop_profiles = {
    'Rice': {
        'N': (80, 95),
        'P': (40, 60),
        'K': (40, 60),
        'temperature': (20, 23),
        'humidity': (75, 85),
        'ph': (6.4, 6.8),
        'rainfall': (180, 260),
    },
    'Maize': {
        'N': (45, 65),
        'P': (35, 50),
        'K': (38, 45),
        'temperature': (23, 28),
        'humidity': (60, 75),
        'ph': (6.5, 7.2),
        'rainfall': (190, 230),
    },
    'Cotton': {
        'N': (85, 98),
        'P': (52, 62),
        'K': (45, 55),
        'temperature': (28, 32),
        'humidity': (50, 65),
        'ph': (6.8, 7.4),
        'rainfall': (600, 700),
    },
    'Groundnut': {
        'N': (20, 35),
        'P': (28, 38),
        'K': (38, 45),
        'temperature': (27, 30),
        'humidity': (65, 75),
        'ph': (6.8, 7.2),
        'rainfall': (800, 900),
    },
    'Redgram': {
        'N': (18, 25),
        'P': (22, 32),
        'K': (28, 35),
        'temperature': (25, 27),
        'humidity': (75, 82),
        'ph': (6.4, 6.7),
        'rainfall': (700, 850),
    },
    'Sugarcane': {
        'N': (100, 120),
        'P': (60, 75),
        'K': (50, 70),
        'temperature': (25, 28),
        'humidity': (70, 80),
        'ph': (6.5, 7.5),
        'rainfall': (750, 900),
    },
    'Wheat': {
        'N': (75, 90),
        'P': (45, 60),
        'K': (35, 50),
        'temperature': (15, 20),
        'humidity': (55, 70),
        'ph': (6.8, 7.8),
        'rainfall': (400, 650),
    },
}

def generate_crop_row(crop_name, num_samples=10):
    """Generate synthetic data for a specific crop."""
    profile = crop_profiles[crop_name]
    rows = []
    
    for _ in range(num_samples):
        row = {
            'N': np.random.uniform(*profile['N']),
            'P': np.random.uniform(*profile['P']),
            'K': np.random.uniform(*profile['K']),
            'temperature': np.random.uniform(*profile['temperature']),
            'humidity': np.random.uniform(*profile['humidity']),
            'ph': np.random.uniform(*profile['ph']),
            'rainfall': np.random.uniform(*profile['rainfall']),
            'label': crop_name,
        }
        rows.append(row)
    
    return rows

# Load existing data
csv_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'hyderabad_crop_data.csv')
df_original = pd.read_csv(csv_path)

print("Original dataset shape:", df_original.shape)
print("Original crops:", df_original['label'].value_counts().to_dict())

# Generate synthetic data for each crop
all_new_rows = []
for crop_name in crop_profiles.keys():
    new_rows = generate_crop_row(crop_name, num_samples=10)
    all_new_rows.extend(new_rows)

df_new = pd.DataFrame(all_new_rows)

# Combine original and new data
df_combined = pd.concat([df_original, df_new], ignore_index=True)

# Round values to 2 decimal places for cleaner CSV
df_combined = df_combined.round(2)

# Save augmented dataset
df_combined.to_csv(csv_path, index=False)

print("\nAugmented dataset shape:", df_combined.shape)
print("Augmented crops:", df_combined['label'].value_counts().to_dict())
print(f"\n✅ Dataset augmented and saved to {csv_path}")
print(f"Total samples: {len(df_combined)}")
print(f"Samples per crop: {len(df_combined) // len(crop_profiles)}")
