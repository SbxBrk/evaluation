
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const c = BigInt64Array;
FuzzerInjectionPoint(2);
const v2 = [-648946389,-268435456,-2147483648,-5,1024,27825,-1024,22535];
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    eval();
FuzzerInjectionPoint(5);
    c = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(6);
    return v2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v2.toString = f3;
FuzzerInjectionPoint(9);
try { v2.toString(); } catch (e) {}
FuzzerInjectionPoint(10);