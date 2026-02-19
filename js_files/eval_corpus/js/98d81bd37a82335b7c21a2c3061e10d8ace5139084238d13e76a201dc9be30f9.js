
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
}
FuzzerInjectionPoint(9);
const v8 = new C1(C1, 0.4290329618895984, C1);
FuzzerInjectionPoint(10);
const v9 = new F6();
FuzzerInjectionPoint(11);
const v10 = [v9,v8];
FuzzerInjectionPoint(12);
function F11() {
FuzzerInjectionPoint(13);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
class C13 extends F11 {

}
FuzzerInjectionPoint(17);
const v14 = new C13();
FuzzerInjectionPoint(18);
v14.toJSON = v10;
FuzzerInjectionPoint(19);
JSON.toJSON = v14;
FuzzerInjectionPoint(20);
for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(21);
    v9["p"] = v16;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
JSON.parse(JSON.stringify(JSON));