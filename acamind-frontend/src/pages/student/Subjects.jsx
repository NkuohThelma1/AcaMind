import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '@/components/common/Card';
import { SUBJECTS } from '@/utils/constants';
import { ArrowRight, BookOpen, Calculator, Dna, FlaskConical, Atom, Monitor, Wifi, Apple, Mountain, Sigma } from 'lucide-react';
import StudentLayout from '@/components/layout/StudentLayout';

const iconMap = {
  BookOpen, Calculator, Dna, FlaskConical, Atom, Monitor, Wifi, Apple, Mountain, Sigma,
};

const Subjects = () => {
  const navigate = useNavigate();

  return (
    <StudentLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">My Subjects</h1>
          <p className="text-dark-500 dark:text-dark-400 mt-2">Select a subject to start learning</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SUBJECTS.map((subject) => {
            const IconComponent = iconMap[subject.icon] || BookOpen;
            return (
              <Card 
                key={subject.id} 
                hover 
                padding="large" 
                className="cursor-pointer group"
                onClick={() => navigate(`/lessons/${subject.id}`)}
              >
                <div className="flex flex-col items-center text-center">
                  <div className={`w-16 h-16 rounded-2xl bg-${subject.color}-100 dark:bg-${subject.color}-900/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <IconComponent className={`w-8 h-8 text-${subject.color}-600`} />
                  </div>
                  <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-100 mb-2">{subject.name}</h3>
                  <p className="text-sm text-dark-500 dark:text-dark-400 mb-4">Access lessons, quizzes, and resources</p>
                  <div className={`flex items-center gap-2 text-${subject.color}-600 font-medium text-sm group-hover:gap-3 transition-all`}>
                    <span>Start Learning</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <Card padding="normal">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary-600">{SUBJECTS.length}</p>
              <p className="text-sm text-dark-500 dark:text-dark-400">Total Subjects</p>
            </div>
          </Card>
          <Card padding="normal">
            <div className="text-center">
              <p className="text-3xl font-bold text-secondary-600">0</p>
              <p className="text-sm text-dark-500 dark:text-dark-400">Completed Lessons</p>
            </div>
          </Card>
          <Card padding="normal">
            <div className="text-center">
              <p className="text-3xl font-bold text-accent-600">0</p>
              <p className="text-sm text-dark-500 dark:text-dark-400">Quizzes Taken</p>
            </div>
          </Card>
        </div>
      </div>
    </StudentLayout>
  );
};

export default Subjects;