// Written by the Recipes bench in the Dragonscale editor.
// Hot-reloadable: this is server_scripts, so /reload is enough.
ServerEvents.recipes(event => {

  // recipes
  // casting table recipe
  event.shaped('slag:table', [
    '',
    'AAA',
    'A A'
  ], {
    A: 'create:andesite_alloy'
  })
});
