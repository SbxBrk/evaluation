
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = f0.length;
FuzzerInjectionPoint(5);
const v3 = constructor();
FuzzerInjectionPoint(6);
v3.constructor = v1;
FuzzerInjectionPoint(7);
v3.Realm.switch(constructor);
FuzzerInjectionPoint(8);