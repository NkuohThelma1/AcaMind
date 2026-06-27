<?php
namespace Database\Seeders;

use App\Models\Subject;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class SubjectSeeder extends Seeder
{
    /**
     * Seed the authoritative Cameroon GCE blueprint: exactly 38 subjects
     * (19 O-Level + 19 A-Level). Truncated + re-inserted to prevent data drift.
     */
    public function run(): void
    {
        $now = now();

        $subjects = collect($this->blueprint())->map(fn ($row) => array_merge($row, [
            'is_active'  => true,
            'created_at' => $now,
            'updated_at' => $now,
        ]));

        Schema::disableForeignKeyConstraints();
        DB::table('subjects')->truncate();
        Schema::enableForeignKeyConstraints();

        Subject::insert($subjects->all());
    }

    private function blueprint(): array
    {
        return [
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
        ];
    }
}
