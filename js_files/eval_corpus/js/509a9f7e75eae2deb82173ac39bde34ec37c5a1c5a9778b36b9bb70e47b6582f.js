
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2,447833935,14,29573,2147483648,65536,10,1073741825,-1902597453];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f2(a3) {
FuzzerInjectionPoint(6);
    return a3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(v0, "toString", { configurable: true, get: f1, set: f2 });
FuzzerInjectionPoint(9);
const v4 = [-2,-9223372036854775807,14,-19137,1000,-1814825215,0,8,10000,-16];
FuzzerInjectionPoint(10);
const v5 = [-4294967296,453953861,7,-2147483648];
FuzzerInjectionPoint(11);
try { v5.indexOf(v4, v0); } catch (e) {}
FuzzerInjectionPoint(12);