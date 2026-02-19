
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2147483647];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return 2147483647;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(6);
const v5 = [2147483647];
FuzzerInjectionPoint(7);
function f6() {
FuzzerInjectionPoint(8);
    return v1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f7(a8) {
FuzzerInjectionPoint(11);
    return a8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Object.defineProperty(v5, Symbol.toPrimitive, { configurable: true, get: f6, set: f7 });
FuzzerInjectionPoint(14);
const v10 = [252245.25675469032,0.19487548234702645];
FuzzerInjectionPoint(15);
v10[Symbol.toPrimitive] = Symbol;
FuzzerInjectionPoint(16);
const v12 = { ...v10 };
FuzzerInjectionPoint(17);
try { ("63515").lastIndexOf(v12); } catch (e) {}
FuzzerInjectionPoint(18);