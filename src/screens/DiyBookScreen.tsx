import React, { useState } from 'react';
import { BottomSheetModal, MaterialIcon, SafeImage } from '../components/AppPrimitives';
import { STITCH_IMAGES } from '../data/seedData';
import { useCareNook } from '../store/useCareNookStore';
import { DiyRecipe } from '../types';

export const DiyBookScreen: React.FC = () => {
  const { state, scheduleRecipeToday, addRecipe, toggleRecipePantryItem } = useCareNook();
  const [filterCat, setFilterCat] = useState<'all' | 'pantry' | 'hair'>('all');
  const [newRecipeSheet, setNewRecipeSheet] = useState(false);

  // New recipe form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'face' | 'hair' | 'body'>('face');
  const [prepTime, setPrepTime] = useState('10 min');
  const [ingredientsSummary, setIngredientsSummary] = useState('');
  const [instructions, setInstructions] = useState('');

  const handleCreateRecipe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !ingredientsSummary.trim()) return;
    addRecipe({
      title: title.trim(),
      category,
      prepTime: prepTime.trim() || '10 min',
      ingredientsSummary: ingredientsSummary.trim(),
      instructions: instructions.trim() || 'Mix and apply gently.',
      allInPantry: true,
    });
    setTitle('');
    setIngredientsSummary('');
    setInstructions('');
    setNewRecipeSheet(false);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Heading + Pantry Filter */}
      <section className="flex flex-col gap-3">
        <div className="flex items-end justify-between gap-2">
          <div>
            <h1 className="font-headline text-[26px] leading-[32px] lg:text-[32px] lg:leading-[38px] font-semibold text-light-primary dark:text-dark-primary">
              DIY Book
            </h1>
            <p className="text-[15px] leading-[22px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Your saved recipes, ready to use.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setNewRecipeSheet(true)}
            className="min-h-[44px] px-4 py-2 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container transition-colors duration-120 shrink-0"
          >
            <span className="text-[13px] font-bold">+ New Recipe</span>
          </button>
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1" role="group" aria-label="Filter DIY recipes">
          {[
            { id: 'all', label: 'All' },
            { id: 'pantry', label: 'Ready to Make' },
            { id: 'hair', label: 'Hair & Scalp' },
          ].map((tab) => {
            const active = filterCat === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilterCat(tab.id as any)}
                className={`min-h-[40px] px-4 py-2 rounded-[12px] border text-[13px] font-bold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
                    : 'bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Recipe Cards List */}
      <section className="flex flex-col gap-4">
        {state.recipes
          .filter((recipe) => {
            if (filterCat === 'pantry') return recipe.statusNote.toLowerCase().includes('pantry');
            if (filterCat === 'hair') return recipe.category === 'hair';
            return true;
          })
          .map((recipe) => {
            const isAllInPantry = recipe.statusNote.toLowerCase().includes('pantry');
            return (
              <article
                key={recipe.id}
                className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] overflow-hidden flex flex-col"
              >
                {recipe.imageUrl && (
                  <div className="relative h-36 sm:h-44 w-full overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant">
                    <SafeImage
                      src={recipe.imageUrl}
                      alt={recipe.imageAlt || recipe.title}
                      className="w-full h-full object-cover"
                      fallbackLabel={recipe.title}
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container text-[12px] font-bold">
                        <MaterialIcon name="check_circle" className="text-[15px]" />
                        <span>{recipe.statusNote}</span>
                      </span>
                    </div>
                  </div>
                )}

                <div className="p-4 sm:p-5 flex flex-col gap-3">
                  <header className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="font-headline text-[20px] leading-[26px] font-semibold text-light-primary dark:text-dark-primary">
                        {recipe.title}
                      </h2>
                      <p className="text-[13px] leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant capitalize">
                        {recipe.category} • {recipe.prepTime} • {recipe.reaction ? `Worked well last time` : 'Custom formula'}
                      </p>
                    </div>
                    {!recipe.imageUrl && (
                      <span
                        className={`text-[12px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                          isAllInPantry
                            ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                            : 'bg-light-surface-variant dark:bg-dark-surface-variant text-light-primary dark:text-dark-primary'
                        }`}
                      >
                        {recipe.statusNote}
                      </span>
                    )}
                  </header>

                  <p className="text-[15px] leading-[22px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {recipe.instructions}
                  </p>

                  {/* Ingredient checklist toggles */}
                  <div className="flex flex-col gap-1.5 pt-2 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                    <span className="text-[12px] font-bold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Pantry ingredients checklist:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {recipe.ingredients.map((ing, idx) => (
                        <button
                          key={ing.name}
                          type="button"
                          onClick={() => toggleRecipePantryItem(recipe.id, idx)}
                          className={`px-2.5 py-1 rounded-[8px] text-[12px] font-bold border transition-colors flex items-center gap-1.5 ${
                            ing.inPantry
                              ? 'bg-light-secondary-container/60 dark:bg-dark-secondary-container/40 text-light-on-secondary-container dark:text-dark-on-secondary-container border-light-secondary/30'
                              : 'bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant border-light-outline-variant dark:border-dark-outline-variant'
                          }`}
                        >
                          <MaterialIcon
                            name={ing.inPantry ? 'check_box' : 'check_box_outline_blank'}
                            className="text-[14px]"
                          />
                          <span>{ing.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <footer className="flex items-center justify-between gap-2 pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant">
                    <button
                      type="button"
                      onClick={() => scheduleRecipeToday(recipe)}
                      className="min-h-[40px] px-4 py-2 rounded-[12px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-primary text-[13px] font-bold hover:bg-light-primary-container transition-colors"
                    >
                      Use Today
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (navigator.clipboard) {
                          void navigator.clipboard.writeText(
                            `${recipe.title}: ${recipe.ingredientsSummary} — ${recipe.instructions}`,
                          );
                        }
                      }}
                      className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[12px] bg-light-surface-container-low dark:bg-dark-surface-container text-light-primary dark:text-dark-primary border border-light-outline-variant dark:border-dark-outline-variant text-[13px] font-bold"
                    >
                      <MaterialIcon name="ios_share" className="text-[18px]" />
                      <span>Share</span>
                    </button>
                  </footer>
                </div>
              </article>
            );
          })}
      </section>

      {/* New Recipe Bottom Sheet */}
      <BottomSheetModal
        open={newRecipeSheet}
        onClose={() => setNewRecipeSheet(false)}
        title="Add New DIY Recipe"
      >
        <form onSubmit={handleCreateRecipe} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="recipe-title" className="text-[13px] font-bold">
              Recipe title
            </label>
            <input
              id="recipe-title"
              type="text"
              required
              placeholder="e.g. Green Tea & Honey Soother"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col gap-1">
              <span className="text-[13px] font-bold">Category</span>
              <div className="grid grid-cols-3 gap-1">
                {(['face', 'hair', 'body'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`min-h-[40px] rounded-[8px] border text-[12px] font-bold capitalize ${
                      category === cat
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="recipe-prep" className="text-[13px] font-bold">
                Prep time
              </label>
              <input
                id="recipe-prep"
                type="text"
                value={prepTime}
                onChange={(e) => setPrepTime(e.target.value)}
                className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="recipe-ingredients" className="text-[13px] font-bold">
              Ingredients (comma separated)
            </label>
            <input
              id="recipe-ingredients"
              type="text"
              required
              placeholder="e.g. 2 tbsp green tea, 1 tsp honey"
              value={ingredientsSummary}
              onChange={(e) => setIngredientsSummary(e.target.value)}
              className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="recipe-instructions" className="text-[13px] font-bold">
              Instructions
            </label>
            <textarea
              id="recipe-instructions"
              rows={3}
              placeholder="Step-by-step mixing and application..."
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px]"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] mt-1 rounded-[12px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-light-on-primary font-bold text-[15px]"
          >
            Save Recipe
          </button>
        </form>
      </BottomSheetModal>
    </div>
  );
};
