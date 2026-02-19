
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Intl;
FuzzerInjectionPoint(2);
const t1 = v2.Collator;
FuzzerInjectionPoint(3);
const v4 = t1();
FuzzerInjectionPoint(4);
const v5 = v2.Segmenter;
FuzzerInjectionPoint(5);
const v6 = new v5(v4, v5);
FuzzerInjectionPoint(6);
function f7(a8, a9) {
FuzzerInjectionPoint(7);
    v4.d = a9;
FuzzerInjectionPoint(8);
    return a9;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v6.constructor = f7;
FuzzerInjectionPoint(11);
const v10 = v6.constructor;
FuzzerInjectionPoint(12);
v10(v10, constructor);
FuzzerInjectionPoint(13);