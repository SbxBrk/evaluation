
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        gc();
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
new C0();
FuzzerInjectionPoint(7);
new C0();
FuzzerInjectionPoint(8);
class C10 {

}
FuzzerInjectionPoint(10);
new C10();
FuzzerInjectionPoint(11);
let v12 = undefined;
FuzzerInjectionPoint(12);
function f13() {
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v12 = f13;
FuzzerInjectionPoint(15);
const v16 = {};
FuzzerInjectionPoint(16);
v16[4] = v16;
FuzzerInjectionPoint(17);
("message").match();