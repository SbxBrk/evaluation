
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = `
FuzzerInjectionPoint(4);
    function F2() {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    class C4 {

        o(a6, a7) {
FuzzerInjectionPoint(9);
            for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(10);
                const v9 = F2 + v8;
FuzzerInjectionPoint(11);
                v9.codePointAt();
FuzzerInjectionPoint(12);
                Object.defineProperty(a7, "c", { value: v9 });
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
        }

    }
FuzzerInjectionPoint(16);
    const v12 = new C4();
FuzzerInjectionPoint(17);
    try { v12.o(Math, C0); } catch (e) {}
FuzzerInjectionPoint(18);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(19);
`;
FuzzerInjectionPoint(20);
eval(v1);