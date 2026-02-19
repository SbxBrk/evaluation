
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C1 extends f0 {

}
FuzzerInjectionPoint(5);
new C1();
FuzzerInjectionPoint(6);
function f5(a6, a7) {
FuzzerInjectionPoint(7);
    new Array(64);
FuzzerInjectionPoint(8);
    const v10 = Array();
FuzzerInjectionPoint(9);
    ({ __proto__: v10 }).pop();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
WeakSet[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(12);
function f15(a16, a17) {
FuzzerInjectionPoint(13);
    a16 <= a16;
FuzzerInjectionPoint(14);
    const v19 = { [WeakSet]: a17 };
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v22 = new Uint8Array(255);
FuzzerInjectionPoint(17);
v22.find(f15);