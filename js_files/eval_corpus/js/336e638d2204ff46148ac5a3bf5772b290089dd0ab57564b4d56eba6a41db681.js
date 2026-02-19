
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4, a5) {
FuzzerInjectionPoint(3);
        this[a5] <<= 0.4290329618895984;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
function F6() {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    this.h = -51253;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = new C1();
FuzzerInjectionPoint(11);
const v10 = new F6();
FuzzerInjectionPoint(12);
const v11 = [v10,v9];
FuzzerInjectionPoint(13);
function F12() {
FuzzerInjectionPoint(14);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
class C14 extends F12 {

}
FuzzerInjectionPoint(18);
const v15 = new C14();
FuzzerInjectionPoint(19);
v15.toJSON = v11;
FuzzerInjectionPoint(20);
JSON.toJSON = v15;
FuzzerInjectionPoint(21);
JSON.parse(JSON.stringify(JSON));