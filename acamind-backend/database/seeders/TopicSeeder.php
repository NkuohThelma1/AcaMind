<?php
namespace Database\Seeders;

use App\Models\Subject;
use App\Models\Topic;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class TopicSeeder extends Seeder
{
    /**
     * Seed the official Cameroon GCE curriculum topics.
     *
     * Structural mapping rules:
     *  - O-Level track tier groups Form 3, Form 4 and Form 5 topics together.
     *  - A-Level track tier groups Lower Sixth and Upper Sixth topics together.
     *
     * The `topics` table uses the 'O-Level' / 'A-Level' enum values, while the
     * subjects blueprint uses the 'O_LEVEL' / 'A_LEVEL' codes — they are mapped
     * here via the subject slug (e.g. 0510-biology / 0710-biology).
     */
    public function run(): void
    {
        Schema::disableForeignKeyConstraints();
        DB::table('topics')->truncate();
        Schema::enableForeignKeyConstraints();

        // Biology O-Level (Form 3, 4 & 5 combined) -> subject 0510-biology
        $this->seedTopics('0510-biology', 'O-Level', 'BIO-O', [
            'Cellular Exchanges and Water',
            'Classification and Variety of Life Forms',
            'Plant and Animal Nutrition — Improving Food Yield',
            'Nutrition and Calorific Requirements',
            'Prevention and Control of Diseases',
            'HIV/AIDS, STIs and Ebola — Risky Behaviour',
            'Intestinal Worms',
            'Interdependence and Ecological Balance',
            'Nutrition in Plants',
            'Nutrition in Animals (Humans and Domestic Animals)',
            'Emerging Diseases and Prevention',
            'The Circulatory System',
            'The Respiratory System',
            'The Excretory System',
            'The Skeletal and Muscular Systems',
            'Saprotrophic Nutrition and Decomposition',
            'Parasitism',
            'Predation and Ecological Equilibrium',
            'Reproduction in Flowering Plants',
            'Food Production Through Animal Rearing',
            'Classical Biotechnology and Food Transformation',
            'Coordination in Plants (Tropisms and Plant Hormones)',
            'Genetics and Inheritance',
            'Human Reproduction',
            'Family Planning and Reproductive Health',
            'Sexually Transmitted Infections (STIs) and HIV/AIDS',
            'The Endocrine System',
            'Modern Biotechnology in Health',
            'The Nervous System and Sense Organs',
            'Ecology and Ecosystem Management',
        ]);

        // Biology A-Level (Lower Sixth & Upper Sixth combined) -> subject 0710-biology
        $this->seedTopics('0710-biology', 'A-Level', 'BIO-A', [
            'Cell Structure and Organisation',
            'Biological Molecules',
            'Movement Across Cell Membranes',
            'Cell Division',
            'Ecosystems and Energy Flow',
            'Populations and Communities',
            'Conservation and Environmental Management',
            'Transport in Plants',
            'Mineral Nutrition in Plants',
            'Digestion and Absorption',
            'Gaseous Exchange',
            'DNA, Genes and Chromosomes',
            'Inheritance',
            'Biotechnology and Genetic Engineering',
            'Homeostasis',
            'Nervous and Endocrine Coordination',
            'Defence Against Disease (Immunology)',
            'Photosynthesis',
            'Respiration',
            'Growth and Reproduction',
            'Evolution and Natural Selection',
            'Classification and Biodiversity',
        ]);
    }

    /**
     * @param  string  $subjectSlug  Slug of the subject the topics belong to.
     * @param  string  $level        Topics enum value: 'O-Level' or 'A-Level'.
     * @param  string  $codePrefix   Prefix used to build unique topic codes.
     * @param  string[]  $titles
     */
    private function seedTopics(string $subjectSlug, string $level, string $codePrefix, array $titles): void
    {
        $subject = Subject::where('slug', $subjectSlug)->firstOrFail();
        $now = now();
        $rows = [];

        foreach (array_values($titles) as $index => $title) {
            $rows[] = [
                'subject_id'    => $subject->id,
                'level'         => $level,
                'code'          => sprintf('%s-%03d', $codePrefix, $index + 1),
                'title'         => $title,
                'is_functional' => true,
                'created_at'    => $now,
                'updated_at'    => $now,
            ];
        }

        Topic::insert($rows);
    }
}
