
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-3,-4294967295,59883,3,-1926439436,24061];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f2(a3) {
FuzzerInjectionPoint(6);
    return f2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(v0, "constructor", { enumerable: true, get: f1, set: f2 });
FuzzerInjectionPoint(9);
class C4 {

}
FuzzerInjectionPoint(11);
function f5() {
FuzzerInjectionPoint(12);
    v0.filter(f5);
FuzzerInjectionPoint(13);
    return f5;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v9 = new BigInt64Array(128);
FuzzerInjectionPoint(16);
const v10 = v9[7];
FuzzerInjectionPoint(17);
function f11(a12, a13) {
FuzzerInjectionPoint(18);
    a12[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(19);
    v10.toString(a12);
FuzzerInjectionPoint(20);
    return a13;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
try { f11(C4); } catch (e) {}