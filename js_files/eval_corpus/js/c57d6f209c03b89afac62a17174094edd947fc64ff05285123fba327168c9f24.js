
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.createExternalizableString;

try { v2(); } catch (e) {}

const t2 = this.DisposableStack;

const v5 = new t2();

try { v5.defer(-536870912); } catch (e) {}