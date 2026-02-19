
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = f0();
FuzzerInjectionPoint(5);
const v6 = f0();
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
[-0.0,483.8711447559356,1000000.0,-1000.0];
FuzzerInjectionPoint(8);
const v9 = [2.0];
FuzzerInjectionPoint(9);
class C10 {

    f;

    constructor(a12, a13) {
FuzzerInjectionPoint(12);
        class C15 extends a12.constructor {

            #g;

            [this];

        }
FuzzerInjectionPoint(16);
        new C15();
FuzzerInjectionPoint(17);
    }

    e = v6;

}
FuzzerInjectionPoint(20);
new C10(v9, v5);
FuzzerInjectionPoint(21);
new C10(v9, C10);
FuzzerInjectionPoint(22);
for (let [i24, i25] = (() => {
FuzzerInjectionPoint(23);
        !8;
FuzzerInjectionPoint(24);
        return [0, 10];
FuzzerInjectionPoint(25);
    })();

    i24 < i25;

    i25--) {
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
function f36() {
FuzzerInjectionPoint(30);
    return v5;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
class C37 extends C10 {

    h;

    constructor(a39, a40, a41, a42) {
FuzzerInjectionPoint(35);
        super(v6, a41);
FuzzerInjectionPoint(36);
    }

}
FuzzerInjectionPoint(38);
new C37();
FuzzerInjectionPoint(39);
new C37();
FuzzerInjectionPoint(40);
new C37();
FuzzerInjectionPoint(41);
const v49 = {

    m(a47, a48) {
FuzzerInjectionPoint(43);
    },

};