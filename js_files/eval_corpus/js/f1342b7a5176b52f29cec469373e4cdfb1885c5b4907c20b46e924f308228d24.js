
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 {

}
FuzzerInjectionPoint(6);
let v3;
FuzzerInjectionPoint(7);
try { v3 = (-1.7160279263159564e+308).constructor(f1); } catch (e) {}
FuzzerInjectionPoint(8);
function f5(a6, a7) {
FuzzerInjectionPoint(9);
    const v8 = { [WeakSet]: a7, h: a6, [a7]: v3, b: C2 };
FuzzerInjectionPoint(10);
    return a6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f5();
FuzzerInjectionPoint(13);
const v12 = new Uint8Array(255);
FuzzerInjectionPoint(14);
v12.find(f5);