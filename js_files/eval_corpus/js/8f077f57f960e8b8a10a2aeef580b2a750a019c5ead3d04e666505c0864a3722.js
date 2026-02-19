
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /a(?!b)/mdvsgy;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Array.toString = f1;
FuzzerInjectionPoint(6);
const v4 = constructor();
FuzzerInjectionPoint(7);
v4.constructor = Array;
FuzzerInjectionPoint(8);
const v5 = v4.SyntaxError;
FuzzerInjectionPoint(9);
try { v5(Array); } catch (e) {}
FuzzerInjectionPoint(10);
([268435441,268435440,16]).concat();
FuzzerInjectionPoint(11);
constructor();
FuzzerInjectionPoint(12);