
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.h = a6;
FuzzerInjectionPoint(4);
    this.d = 1073741824;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = new F3(-1000.0, 1e-15);
FuzzerInjectionPoint(7);
const v8 = {};
FuzzerInjectionPoint(8);
class C9 {

    constructor(a11, a12, a13) {
FuzzerInjectionPoint(10);
        this.toJSON = v7;
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
function F14() {
FuzzerInjectionPoint(14);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    this.h = -51253;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v17 = new C9();
FuzzerInjectionPoint(18);
const v18 = new F14();
FuzzerInjectionPoint(19);
v18.toJSON = v8;
FuzzerInjectionPoint(20);
const v19 = [v18,v17];
FuzzerInjectionPoint(21);
function F20() {
FuzzerInjectionPoint(22);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
class C22 extends F20 {

}
FuzzerInjectionPoint(26);
const v23 = new C22();
FuzzerInjectionPoint(27);
v23.toJSON = v19;
FuzzerInjectionPoint(28);
JSON.toJSON = v23;
FuzzerInjectionPoint(29);
JSON.parse(JSON.stringify(JSON));