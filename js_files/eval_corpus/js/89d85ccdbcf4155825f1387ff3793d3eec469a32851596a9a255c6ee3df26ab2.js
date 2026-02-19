
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(4);
    const v8 = {

        set b(a6) {
FuzzerInjectionPoint(6);
            let v7;
FuzzerInjectionPoint(7);
            try { v7 = a6(); } catch (e) {}
FuzzerInjectionPoint(8);
            C0 = v7;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    return v8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v10 = f1(f1, f1, f1(f1, f1, C0));
FuzzerInjectionPoint(14);
for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(15);
    let v12 = 0;
FuzzerInjectionPoint(16);
    do {
FuzzerInjectionPoint(17);
        v10.b = v10;
FuzzerInjectionPoint(18);
        v12++;
FuzzerInjectionPoint(19);
    } while (v12 < 9)
FuzzerInjectionPoint(20);
}