<?php
namespace Database\Seeders;

use App\Models\Question;
use App\Models\Quiz;
use App\Models\Subject;
use App\Models\Topic;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Basic accounts
        User::updateOrCreate(
            ['email' => 'admin@acamind.com'],
            [
                'name' => 'Admin User',
                'student_id' => 'ADM001',
                'password' => Hash::make('password123'),
                'role' => 'admin',
            ]
        );

        User::updateOrCreate(
            ['email' => 'student@acamind.com'],
            [
                'name' => 'Test Student',
                'student_id' => 'STU001',
                'password' => Hash::make('password123'),
                'role' => 'student',
                'grade' => 'Form 5',
                'school' => 'Government Bilingual High School',
            ]
        );

        // --- Cameroon GCE Blueprint Subjects (strict, exact 38 rows) ---
        // Truncate + insert blueprint subjects to prevent data drift across the app.
        $subjects = collect([
            // --- 19 O-Level Subjects ---
            ['code' => '0510', 'name' => 'Biology', 'level' => 'O_LEVEL', 'category' => 'Science', 'slug' => '0510-biology'],
            ['code' => '0515', 'name' => 'Chemistry', 'level' => 'O_LEVEL', 'category' => 'Science', 'slug' => '0515-chemistry'],
            ['code' => '0525', 'name' => 'Economics', 'level' => 'O_LEVEL', 'category' => 'Social Science', 'slug' => '0525-economics'],
            ['code' => '0530', 'name' => 'English Language', 'level' => 'O_LEVEL', 'category' => 'Core', 'slug' => '0530-english-language'],
            ['code' => '0535', 'name' => 'Literature in English', 'level' => 'O_LEVEL', 'category' => 'Arts', 'slug' => '0535-literature-in-english'],
            ['code' => '0540', 'name' => 'Food and Nutrition', 'level' => 'O_LEVEL', 'category' => 'Vocational', 'slug' => '0540-food-and-nutrition'],
            ['code' => '0545', 'name' => 'French', 'level' => 'O_LEVEL', 'category' => 'Core', 'slug' => '0545-french'],
            ['code' => '0546', 'name' => 'Special Bilingual Education French', 'level' => 'O_LEVEL', 'category' => 'Language', 'slug' => '0546-special-bilingual-education-french'],
            ['code' => '0550', 'name' => 'Geography', 'level' => 'O_LEVEL', 'category' => 'Mixed', 'slug' => '0550-geography'],
            ['code' => '0555', 'name' => 'Geology', 'level' => 'O_LEVEL', 'category' => 'Science', 'slug' => '0555-geology'],
            ['code' => '0560', 'name' => 'History', 'level' => 'O_LEVEL', 'category' => 'Arts', 'slug' => '0560-history'],
            ['code' => '0562', 'name' => 'Citizenship Education', 'level' => 'O_LEVEL', 'category' => 'Arts', 'slug' => '0562-citizenship-education'],
            ['code' => '0565', 'name' => 'Human Biology', 'level' => 'O_LEVEL', 'category' => 'Science', 'slug' => '0565-human-biology'],
            ['code' => '0570', 'name' => 'Mathematics', 'level' => 'O_LEVEL', 'category' => 'Core', 'slug' => '0570-mathematics'],
            ['code' => '0575', 'name' => 'Additional Mathematics', 'level' => 'O_LEVEL', 'category' => 'Science', 'slug' => '0575-additional-mathematics'],
            ['code' => '0580', 'name' => 'Physics', 'level' => 'O_LEVEL', 'category' => 'Science', 'slug' => '0580-physics'],
            ['code' => '0585', 'name' => 'Religious Studies', 'level' => 'O_LEVEL', 'category' => 'Arts', 'slug' => '0585-religious-studies'],
            ['code' => '0590', 'name' => 'Logic', 'level' => 'O_LEVEL', 'category' => 'Arts', 'slug' => '0590-logic'],
            ['code' => '0595', 'name' => 'Computer Science', 'level' => 'O_LEVEL', 'category' => 'Science', 'slug' => '0595-computer-science'],

            // --- 19 A-Level Subjects ---
            ['code' => '0710', 'name' => 'Biology', 'level' => 'A_LEVEL', 'category' => 'Science', 'slug' => '0710-biology'],
            ['code' => '0715', 'name' => 'Chemistry', 'level' => 'A_LEVEL', 'category' => 'Science', 'slug' => '0715-chemistry'],
            ['code' => '0725', 'name' => 'Economics', 'level' => 'A_LEVEL', 'category' => 'Social Science', 'slug' => '0725-economics'],
            ['code' => '0730', 'name' => 'English Language', 'level' => 'A_LEVEL', 'category' => 'Arts', 'slug' => '0730-english-language'],
            ['code' => '0735', 'name' => 'Literature in English', 'level' => 'A_LEVEL', 'category' => 'Arts', 'slug' => '0735-literature-in-english'],
            ['code' => '0740', 'name' => 'Food Science and Nutrition', 'level' => 'A_LEVEL', 'category' => 'Vocational', 'slug' => '0740-food-science-and-nutrition'],
            ['code' => '0745', 'name' => 'French', 'level' => 'A_LEVEL', 'category' => 'Arts', 'slug' => '0745-french'],
            ['code' => '0746', 'name' => 'Special Bilingual Education French', 'level' => 'A_LEVEL', 'category' => 'Arts', 'slug' => '0746-special-bilingual-education-french'],
            ['code' => '0750', 'name' => 'Geography', 'level' => 'A_LEVEL', 'category' => 'Mixed', 'slug' => '0750-geography'],
            ['code' => '0755', 'name' => 'Geology', 'level' => 'A_LEVEL', 'category' => 'Science', 'slug' => '0755-geology'],
            ['code' => '0760', 'name' => 'History', 'level' => 'A_LEVEL', 'category' => 'Arts', 'slug' => '0760-history'],
            ['code' => '0765', 'name' => 'Pure Mathematics With Mechanics', 'level' => 'A_LEVEL', 'category' => 'Math', 'slug' => '0765-pure-mathematics-with-mechanics'],
            ['code' => '0770', 'name' => 'Pure Mathematics With Statistics', 'level' => 'A_LEVEL', 'category' => 'Math', 'slug' => '0770-pure-mathematics-with-statistics'],
            ['code' => '0775', 'name' => 'Further Mathematics', 'level' => 'A_LEVEL', 'category' => 'Math', 'slug' => '0775-further-mathematics'],
            ['code' => '0780', 'name' => 'Physics', 'level' => 'A_LEVEL', 'category' => 'Science', 'slug' => '0780-physics'],
            ['code' => '0785', 'name' => 'Religious Studies', 'level' => 'A_LEVEL', 'category' => 'Arts', 'slug' => '0785-religious-studies'],
            ['code' => '0790', 'name' => 'Philosophy', 'level' => 'A_LEVEL', 'category' => 'Arts', 'slug' => '0790-philosophy'],
            ['code' => '0795', 'name' => 'Computer Science', 'level' => 'A_LEVEL', 'category' => 'Tech', 'slug' => '0795-computer-science'],
            ['code' => '0796', 'name' => 'Information and Communication Technology', 'level' => 'A_LEVEL', 'category' => 'Tech', 'slug' => '0796-information-and-communication-technology'],
        ]);

        DB::table('subjects')->truncate();
        Subject::insert($subjects->values()->all());

        // Stop here: topics/quizzes seeding depends on PoC subject slugs/icons.
        // This step is intended to ONLY seed the `subjects` table.
        return;



        // Biology PoC: 20 topics total (10 O-level + 10 A-level)
        $biology = Subject::where('slug', 'biology')->firstOrFail();

        $oLevelTopics = [
            '1. Cell Structure and Function',
            '2. Transport in Cells',
            '3. Diffusion and Osmosis',
            '4. Respiration in Cells',
            '5. Enzymes',
            '6. Nutrition in Animals',
            '7. Nutrition in Plants',
            '8. Photosynthesis',
            '9. Respiration in Humans',
            '10. Excretion',
        ];

        $aLevelTopics = [
            '1. Cell Division (Mitosis and Meiosis)',
            '2. Genetics and Inheritance',
            '3. Variation and Selection',
            '4. Ecology and Ecosystems',
            '5. Human Physiology',
            '6. Plant Physiology',
            '7. Microbiology',
            '8. Biotechnology Applications',
            '9. Evolutionary Biology',
            '10. Environmental Control',
        ];

        $createTopicsForLevel = function (string $level, array $titles) use ($biology) {
            $topics = [];
            $i = 1;
            foreach ($titles as $title) {
                $code = 'BIO-' . strtolower(str_replace(['.', ' '], ['','-'], $title)) . '-' . $level;
                $isFunctional = $i <= 5; // first 5 topics of each level are functional PoC

                $topic = Topic::updateOrCreate(
                    [
                        'subject_id' => $biology->id,
                        'level' => $level,
                        'code' => $code,
                    ],
                    [
                        'title' => $title,
                        'is_functional' => $isFunctional,
                    ]
                );

                $topics[] = $topic;
                $i++;
            }
            return $topics;
        };

        $oTopics = $createTopicsForLevel('O-Level', $oLevelTopics);
        $aTopics = $createTopicsForLevel('A-Level', $aLevelTopics);

        $functionalTopics = array_merge(
            array_slice($oTopics, 0, 5),
            array_slice($aTopics, 0, 5)
        );

        // Create one adaptive quiz per functional PoC topic (small but representative)
        // Each quiz gets 3 MCQs balanced across easy/medium/hard.
        $quizSeed = [
            // topic index 0..4 (O-level functional)
            [
                [
                    'question' => 'What is the basic unit of life?',
                    'options' => [
                        ['id' => 'a', 'text' => 'Atom'],
                        ['id' => 'b', 'text' => 'Cell'],
                        ['id' => 'c', 'text' => 'Molecule'],
                        ['id' => 'd', 'text' => 'Organ'],
                    ],
                    'correct_answer' => 'b',
                    'explanation' => 'The cell is the basic structural and functional unit of all living organisms.',
                    'difficulty' => 'easy',
                ],
                [
                    'question' => 'Which organelle is the site of aerobic respiration?',
                    'options' => [
                        ['id' => 'a', 'text' => 'Mitochondria'],
                        ['id' => 'b', 'text' => 'Ribosomes'],
                        ['id' => 'c', 'text' => 'Golgi apparatus'],
                        ['id' => 'd', 'text' => 'Nucleus'],
                    ],
                    'correct_answer' => 'a',
                    'explanation' => 'Mitochondria are the primary site where aerobic respiration occurs producing ATP.',
                    'difficulty' => 'medium',
                ],
                [
                    'question' => 'A cell is producing large quantities of proteins for secretion. Which organelle is most associated with this role?',
                    'options' => [
                        ['id' => 'a', 'text' => 'Lysosome'],
                        ['id' => 'b', 'text' => 'Endoplasmic reticulum (rough ER)'],
                        ['id' => 'c', 'text' => 'Central vacuole'],
                        ['id' => 'd', 'text' => 'Cytoplasm'],
                    ],
                    'correct_answer' => 'b',
                    'explanation' => 'Rough ER has ribosomes and is heavily involved in synthesis of secreted proteins.',
                    'difficulty' => 'hard',
                ],
            ],
            [
                [
                    'question' => 'Oxygen is absorbed by organisms mainly by...',
                    'options' => [
                        ['id' => 'a', 'text' => 'Diffusion through the skin'],
                        ['id' => 'b', 'text' => 'Transport in blood'],
                        ['id' => 'c', 'text' => 'Active transport through gills'],
                        ['id' => 'd', 'text' => 'Photosynthesis'],
                    ],
                    'correct_answer' => 'a',
                    'explanation' => 'Many organisms exchange gases by diffusion across a moist surface (e.g., skin).',
                    'difficulty' => 'easy',
                ],
                [
                    'question' => 'In humans, glucose is absorbed from the intestine into the blood by...',
                    'options' => [
                        ['id' => 'a', 'text' => 'Diffusion only'],
                        ['id' => 'b', 'text' => 'Active transport across the epithelium'],
                        ['id' => 'c', 'text' => 'Filtration at the alveoli'],
                        ['id' => 'd', 'text' => 'Osmosis through the capillaries'],
                    ],
                    'correct_answer' => 'b',
                    'explanation' => 'Glucose absorption is largely via active transport when concentrations differ.',
                    'difficulty' => 'medium',
                ],
                [
                    'question' => 'Why do villi increase the rate of absorption in the small intestine?',
                    'options' => [
                        ['id' => 'a', 'text' => 'They reduce the surface area'],
                        ['id' => 'b', 'text' => 'They increase surface area and provide capillaries for rapid transport'],
                        ['id' => 'c', 'text' => 'They prevent diffusion'],
                        ['id' => 'd', 'text' => 'They stop enzymes from working'],
                    ],
                    'correct_answer' => 'b',
                    'explanation' => 'Villi increase surface area and have extensive blood supply to maintain a concentration gradient.',
                    'difficulty' => 'hard',
                ],
            ],
            [
                [
                    'question' => 'Osmosis is the movement of...',
                    'options' => [
                        ['id' => 'a', 'text' => 'Water molecules through a partially permeable membrane from dilute to concentrated solution'],
                        ['id' => 'b', 'text' => 'Glucose molecules through any membrane'],
                        ['id' => 'c', 'text' => 'Oxygen molecules from high pressure to low pressure only'],
                        ['id' => 'd', 'text' => 'Carbon dioxide molecules against a gradient'],
                    ],
                    'correct_answer' => 'a',
                    'explanation' => 'Osmosis refers to water movement through a partially permeable membrane from dilute to concentrated solution.',
                    'difficulty' => 'easy',
                ],
                [
                    'question' => 'If a potato is placed in a hypertonic solution, it will...',
                    'options' => [
                        ['id' => 'a', 'text' => 'Gain mass due to osmosis'],
                        ['id' => 'b', 'text' => 'Lose mass due to osmosis'],
                        ['id' => 'c', 'text' => 'Stay the same mass'],
                        ['id' => 'd', 'text' => 'Stop diffusion completely'],
                    ],
                    'correct_answer' => 'b',
                    'explanation' => 'Hypertonic solutions have higher solute concentration, so water moves out of the potato.',
                    'difficulty' => 'medium',
                ],
                [
                    'question' => 'Which factor most directly affects the rate of diffusion across a membrane?',
                    'options' => [
                        ['id' => 'a', 'text' => 'Membrane thickness'],
                        ['id' => 'b', 'text' => 'Number of chromosomes'],
                        ['id' => 'c', 'text' => 'Color of the solution'],
                        ['id' => 'd', 'text' => 'Presence of ATP only'],
                    ],
                    'correct_answer' => 'a',
                    'explanation' => 'Diffusion rate increases with thinner membranes (and larger surface area/steeper concentration gradient).',
                    'difficulty' => 'hard',
                ],
            ],
            [
                [
                    'question' => 'Respiration is the process of...',
                    'options' => [
                        ['id' => 'a', 'text' => 'Making glucose from sunlight'],
                        ['id' => 'b', 'text' => 'Breaking down food to release energy'],
                        ['id' => 'c', 'text' => 'Producing oxygen from water'],
                        ['id' => 'd', 'text' => 'Forming proteins from amino acids only'],
                    ],
                    'correct_answer' => 'b',
                    'explanation' => 'Respiration breaks down food substances to release usable energy.',
                    'difficulty' => 'easy',
                ],
                [
                    'question' => 'In aerobic respiration, the final product released is...',
                    'options' => [
                        ['id' => 'a', 'text' => 'Lactic acid'],
                        ['id' => 'b', 'text' => 'Ethanol and carbon dioxide only'],
                        ['id' => 'c', 'text' => 'Carbon dioxide and water'],
                        ['id' => 'd', 'text' => 'Oxygen'],
                    ],
                    'correct_answer' => 'c',
                    'explanation' => 'Aerobic respiration uses oxygen and ends by producing carbon dioxide and water.',
                    'difficulty' => 'medium',
                ],
                [
                    'question' => 'A person exercises and breathes faster. Which statement best explains this?',
                    'options' => [
                        ['id' => 'a', 'text' => 'Cells need less oxygen during exercise'],
                        ['id' => 'b', 'text' => 'More energy is needed, so oxygen supply and CO2 removal must increase'],
                        ['id' => 'c', 'text' => 'Breathing faster reduces diffusion'],
                        ['id' => 'd', 'text' => 'ATP is produced only in the lungs'],
                    ],
                    'correct_answer' => 'b',
                    'explanation' => 'Increased respiration rate supports higher oxygen uptake and CO2 removal for greater energy demand.',
                    'difficulty' => 'hard',
                ],
            ],
            [
                [
                    'question' => 'Enzymes are best described as...',
                    'options' => [
                        ['id' => 'a', 'text' => 'Biological catalysts that speed up reactions'],
                        ['id' => 'b', 'text' => 'Inorganic salts that stop reactions'],
                        ['id' => 'c', 'text' => 'Proteins that always destroy energy'],
                        ['id' => 'd', 'text' => 'Carbohydrates that provide oxygen'],
                    ],
                    'correct_answer' => 'a',
                    'explanation' => 'Enzymes catalyze (speed up) biochemical reactions without being consumed.',
                    'difficulty' => 'easy',
                ],
                [
                    'question' => 'What happens to enzyme activity when temperature rises beyond the optimum?',
                    'options' => [
                        ['id' => 'a', 'text' => 'Activity decreases due to denaturation'],
                        ['id' => 'b', 'text' => 'Activity increases indefinitely'],
                        ['id' => 'c', 'text' => 'Enzyme becomes a new enzyme instantly'],
                        ['id' => 'd', 'text' => 'Substrate is not affected'],
                    ],
                    'correct_answer' => 'a',
                    'explanation' => 'High temperatures cause enzymes to denature, reducing activity.',
                    'difficulty' => 'medium',
                ],
                [
                    'question' => 'Why do enzymes have an optimum pH?',
                    'options' => [
                        ['id' => 'a', 'text' => 'Because pH changes the enzyme’s shape and active site charges'],
                        ['id' => 'b', 'text' => 'Because pH changes the substrate color only'],
                        ['id' => 'c', 'text' => 'Because pH creates more substrates'],
                        ['id' => 'd', 'text' => 'Because pH blocks oxygen entirely'],
                    ],
                    'correct_answer' => 'a',
                    'explanation' => 'pH affects the ionization of amino acids, changing active-site shape and function.',
                    'difficulty' => 'hard',
                ],
            ],
        ];

        $quizCount = 0;
        $functionalTopicsCount = count($functionalTopics);

        foreach ($functionalTopics as $idx => $topic) {
            if ($quizCount >= $functionalTopicsCount) {
                break;
            }

            $quiz = Quiz::create([
                'subject_id' => $biology->id,
                'title' => 'Biology PoC: ' . $topic->title,
                'description' => 'Adaptive engine PoC quiz for topic: ' . $topic->title,
                'difficulty' => $topic->is_functional ? 'medium' : 'easy',
                'duration' => 20,
                'total_questions' => 3,
                'passing_score' => 60,
                'is_adaptive' => true,
            ]);

            // Cycle through seed templates (each provides 3 questions balanced)
            $seedBundle = $quizSeed[$idx % count($quizSeed)];

            foreach ($seedBundle as $qIndex => $q) {
                // Explicitly save correct integer topic_id on every question row
                Question::create([
                    'quiz_id' => $quiz->id,
                    'question' => $q['question'],
                    'options' => $q['options'],
                    'correct_answer' => $q['correct_answer'],
                    'explanation' => $q['explanation'],
                    'difficulty' => $q['difficulty'],
                    'points' => 1,
                    'order' => $qIndex + 1,
                    'topic_id' => $topic->id,
                ]);
            }

            $quizCount++;
        }
    }
}

