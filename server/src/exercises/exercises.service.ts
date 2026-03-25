import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Exercise, ExerciseDocument } from './exercises.schema';

@Injectable()
export class ExercisesService {
  constructor(
    @InjectModel(Exercise.name)
    private exerciseModel: Model<ExerciseDocument>,
  ) {}

  async findAll() {
    return this.exerciseModel.find();
  }

  async seed() {
    const data = [
      // Max-Effort Upper Body lifts
      { name: 'Barbell Bench Press', category: 'bench_press' },
      { name: 'Barbell Floor Press', category: 'bench_press' },
      { name: 'Rack Lockouts', category: 'bench_press' },
      { name: 'Incline Barbell Bench Press', category: 'bench_press' },
      { name: 'Close-Grip Bench Press', category: 'bench_press' },
      { name: 'Board Press', category: 'bench_press' },

      // Supplemental / Rep-day pressing
      { name: 'Flat DB Bench Press', category: 'supplemental_press' },
      { name: 'Incline DB Bench Press', category: 'supplemental_press' },
      { name: 'DB Floor Press', category: 'supplemental_press' },
      { name: 'DB Bench Press on Swiss Ball', category: 'supplemental_press' },
      { name: 'Barbell Push-Ups', category: 'supplemental_press' },
      { name: 'Blast Strap Push-Ups', category: 'supplemental_press' },
      { name: 'Push-Up Variations', category: 'supplemental_press' },

      // Horizontal pulling (rows)
      { name: 'DB Rows', category: 'horizontal_pull' },
      { name: 'Barbell Rows', category: 'horizontal_pull' },
      { name: 'Seated Cable Rows', category: 'horizontal_pull' },
      { name: 'T-Bar Rows', category: 'horizontal_pull' },
      { name: 'Chest Supported Rows', category: 'horizontal_pull' },

      // Vertical pulling
      { name: 'Weighted Chin-Ups', category: 'vertical_pull' },
      { name: 'Chin-Ups', category: 'vertical_pull' },
      { name: 'Lat Pulldowns', category: 'vertical_pull' },
      { name: 'Straight Arm Pulldowns', category: 'vertical_pull' },

      // Rear delts
      { name: 'Rear Delt Flyes', category: 'rear_delt' },
      { name: 'Scarecrows', category: 'rear_delt' },
      { name: 'Face Pulls', category: 'rear_delt' },
      { name: 'Seated DB Power Cleans', category: 'rear_delt' },
      { name: 'Band Pull-Aparts', category: 'rear_delt' },

      // Medial delts
      { name: 'DB Lateral Raises', category: 'medial_delt' },
      { name: 'L-Lateral Raises', category: 'medial_delt' },
      { name: 'Cable Lateral Raises', category: 'medial_delt' },
      { name: 'DB Military Press', category: 'medial_delt' },
      { name: 'DB Side Press', category: 'medial_delt' },

      // Traps
      { name: 'DB Shrugs', category: 'traps' },
      { name: 'Barbell Shrugs', category: 'traps' },
      { name: 'Behind the Back Barbell Shrugs', category: 'traps' },

      // Biceps
      { name: 'Barbell Curls', category: 'biceps' },
      { name: 'DB Curls', category: 'biceps' },
      { name: 'Seated Incline DB Curls', category: 'biceps' },
      { name: 'Hammer Curls', category: 'biceps' },
      { name: 'Zottmann Curls', category: 'biceps' },
      { name: 'Iso-Hold DB Curls', category: 'biceps' },

      // Triceps
      { name: 'DB Triceps Extensions', category: 'triceps' },
      { name: 'Triceps Pushdowns', category: 'triceps' },

      // Grip / Forearms
      { name: 'Wrist Roller', category: 'grip' },
      { name: 'Thick Bar Holds', category: 'grip' },
      { name: 'Plate Pinch Gripping', category: 'grip' },
      { name: 'Captains of Crush Gripper', category: 'grip' },
      { name: 'Rice Digs', category: 'grip' },

      // Jump training
      { name: 'Box Jumps', category: 'jump' },
      { name: 'Vertical Jumps', category: 'jump' },
      { name: 'Broad Jumps', category: 'jump' },
      { name: 'Hurdle Hops', category: 'jump' },
      { name: 'Box Squat into Box Jump', category: 'jump' },
      { name: 'Depth Jumps', category: 'jump' },
      { name: 'Weighted Reactive Box Jumps', category: 'jump' },

      // Squat variations (ME Lower)
      { name: 'Box Squats', category: 'squat' },
      { name: 'Free Squats', category: 'squat' },

      // Deadlift variations (ME Lower)
      { name: 'Straight Bar Deadlift', category: 'deadlift' },
      { name: 'Sumo Deadlift', category: 'deadlift' },
      { name: 'Trap Bar Deadlift', category: 'deadlift' },
      { name: 'Rack Pulls', category: 'deadlift' },

      // Unilateral lower body
      { name: 'Bulgarian Split Squats', category: 'unilateral_lower' },
      { name: 'Barbell Reverse Lunge', category: 'unilateral_lower' },
      { name: 'Barbell Reverse Lunge w/ Knee Lift', category: 'unilateral_lower' },
      { name: 'Step-Ups', category: 'unilateral_lower' },
      { name: 'Walking Lunges', category: 'unilateral_lower' },
      { name: 'Backward Sled Drags', category: 'unilateral_lower' },
      { name: 'Forward Sled Drags', category: 'unilateral_lower' },

      // Hip extension / Posterior chain
      { name: '45-Degree Hyperextensions', category: 'hip_extension' },
      { name: 'Reverse Hyperextensions', category: 'hip_extension' },
      { name: 'Pull-Throughs', category: 'hip_extension' },
      { name: 'Swiss Ball Back Bridge + Leg Curl', category: 'hip_extension' },
      { name: 'Glute-Ham Raises', category: 'hip_extension' },
      { name: 'Romanian Deadlift', category: 'hip_extension' },

      // Abdominals
      { name: 'DB Side Bends', category: 'abs' },
      { name: 'Offset Barbell Side Bends', category: 'abs' },
      { name: 'Barbell Russian Twists', category: 'abs' },
      { name: 'Low Cable Pull-Ins', category: 'abs' },
      { name: 'Hanging Leg Raises', category: 'abs' },
      { name: 'Weighted Swiss Ball Crunches', category: 'abs' },
      { name: 'Spread-Eagle Sit-Ups', category: 'abs' },
      { name: 'Standing Sit-Ups', category: 'abs' },
      { name: 'Sprinter Sit-Ups', category: 'abs' },
      { name: 'V-Ups', category: 'abs' },
      { name: 'Toe Touches', category: 'abs' },
    ];

    for (const ex of data) {
      await this.exerciseModel.updateOne(
        { name: ex.name },
        { $set: ex },
        { upsert: true },
      );
    }

    return { seeded: true };
  }
}
