# @swisspost/design-system-eslint

## 10.13.0

### Patch Changes

- Fix the HTML parser's global scope for ESLint 10. Preserve the underlying error when the internet header configuration URL is invalid. (by [@gfellerph](https://github.com/gfellerph) with [#9271](https://github.com/swisspost/design-system/pull/9271))

## 10.12.0

## 10.11.0

## 10.10.0

## 10.9.0

## 10.8.0

## 10.7.0

## 10.6.0

## 10.5.0

## 10.4.0

## 10.3.0

## 10.2.0

## 10.1.0

## 10.0.1

## 10.0.0

### Minor Changes

- Added support for Angular dynamic class bindings in class replacement migration rule, supporting [class.foo], [ngClass], and [class] attributes. (by [@myrta2302](https://github.com/myrta2302) with [#6979](https://github.com/swisspost/design-system/pull/6979))

- Added the automigration rule to update the HTML class `.h-visibilityhidden` to `.visibility-hidden`. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#6141](https://github.com/swisspost/design-system/pull/6141))

- Added a migration rule that deletes all deprecated CSS classes from the code and removes the class attribute entirely if it becomes empty. (by [@myrta2302](https://github.com/myrta2302) and [@alizedebray](https://github.com/alizedebray) with [#6893](https://github.com/swisspost/design-system/pull/6893))

- Added the automigration rule to update the HTML class `h-clearfix` to `clearfix`. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#6141](https://github.com/swisspost/design-system/pull/6141))

### Patch Changes

- Added a migration rule for the updated 'rounded' utility classes. (by [@leagrdv](https://github.com/leagrdv) with [#4907](https://github.com/swisspost/design-system/pull/4907))

- Fixed serialization issues in automigration rules that caused attribute names to be lowercased and valueless attributes to get `=""` appended. (by [@myrta2302](https://github.com/myrta2302) with [#7510](https://github.com/swisspost/design-system/pull/7510))

- Added a migration rule to replace deprecated `form-text` class with the updated `form-hint` class. (by [@myrta2302](https://github.com/myrta2302) and [@alizedebray](https://github.com/alizedebray) with [#6142](https://github.com/swisspost/design-system/pull/6142))

## 10.0.0-next.76

## 10.0.0-next.75

## 10.0.0-next.74

## 10.0.0-next.73

## 10.0.0-next.72

## 10.0.0-next.71

## 10.0.0-next.70

## 10.0.0-next.69

## 10.0.0-next.68

### Patch Changes

- Fixed serialization issues in automigration rules that caused attribute names to be lowercased and valueless attributes to get `=""` appended. (by [@myrta2302](https://github.com/myrta2302) with [#7510](https://github.com/swisspost/design-system/pull/7510))

## 10.0.0-next.67

## 10.0.0-next.66

## 10.0.0-next.65

## 10.0.0-next.64

## 10.0.0-next.63

## 10.0.0-next.62

## 10.0.0-next.61

### Minor Changes

- Added support for Angular dynamic class bindings in class replacement migration rule, supporting [class.foo], [ngClass], and [class] attributes. (by [@myrta2302](https://github.com/myrta2302) with [#6979](https://github.com/swisspost/design-system/pull/6979))

## 10.0.0-next.60

## 10.0.0-next.59

## 10.0.0-next.58

## 10.0.0-next.57

### Minor Changes

- Added a migration rule that deletes all deprecated CSS classes from the code and removes the class attribute entirely if it becomes empty. (by [@myrta2302](https://github.com/myrta2302) with [#6893](https://github.com/swisspost/design-system/pull/6893))

## 10.0.0-next.56

## 10.0.0-next.55

## 10.0.0-next.54

## 1.1.0-next.2

### Minor Changes

- Added the automigration rule to update the HTML class `h-visibilityhidden` to `visibility-hidden`. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#6141](https://github.com/swisspost/design-system/pull/6141))

- Added the automigration rule to update the HTML class `h-clearfix` to `clearfix`. (by [@oliverschuerch](https://github.com/oliverschuerch) with [#6141](https://github.com/swisspost/design-system/pull/6141))

## 1.0.1-next.1

### Patch Changes

- Added a migration rule to replace deprecated `form-text` class with the updated `form-hint` class. (by [@myrta2302](https://github.com/myrta2302) with [#6142](https://github.com/swisspost/design-system/pull/6142))

## 1.0.1-next.0

### Patch Changes

- Added a migration rule for the updated 'rounded' utility classes. (by [@leagrdv](https://github.com/leagrdv) with [#4907](https://github.com/swisspost/design-system/pull/4907))
