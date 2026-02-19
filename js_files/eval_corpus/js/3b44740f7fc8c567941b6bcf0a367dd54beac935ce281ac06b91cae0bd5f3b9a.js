
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
const v2 = new C0();
FuzzerInjectionPoint(5);
function F3(a5, a6, a7) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v8 = new F3();
FuzzerInjectionPoint(9);
const v9 = new F3();
FuzzerInjectionPoint(10);
class C10 {

}
FuzzerInjectionPoint(12);
new C10(v1, v8, v2);
FuzzerInjectionPoint(13);
new C10(v1, v9, C0);
FuzzerInjectionPoint(14);
let v13 = -7631;
FuzzerInjectionPoint(15);
let v15 = 2349;
FuzzerInjectionPoint(16);
for (;

    (() => {
FuzzerInjectionPoint(18);
        const v17 = v15--;
FuzzerInjectionPoint(19);
        const v18 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(20);
        const v24 = {

            m(a20, a21, a22) {
FuzzerInjectionPoint(22);
                a22(v18);
FuzzerInjectionPoint(23);
            },

        };
FuzzerInjectionPoint(25);
        return v17;
FuzzerInjectionPoint(26);
    })();

    ) {
FuzzerInjectionPoint(28);
    v13 = BigUint64Array;
FuzzerInjectionPoint(29);
    v13[5] <<= 65536;
FuzzerInjectionPoint(30);
}