
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    function f4() {
FuzzerInjectionPoint(5);
        return C0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    class C5 {

        constructor(a7, a8, a9, a10) {
FuzzerInjectionPoint(9);
            const v11 = async (a12, a13, a14, a15) => {
FuzzerInjectionPoint(10);
                return f4;
FuzzerInjectionPoint(11);
            };
FuzzerInjectionPoint(12);
            const v16 = this.constructor;
FuzzerInjectionPoint(13);
            try { new v16(); } catch (e) {}
FuzzerInjectionPoint(14);
            this.constructor = f4;
FuzzerInjectionPoint(15);
            const v18 = this.constructor;
FuzzerInjectionPoint(16);
            let v19;
FuzzerInjectionPoint(17);
            try { v19 = v18(a2, f1); } catch (e) {}
FuzzerInjectionPoint(18);
            v19.length;
FuzzerInjectionPoint(19);
        }

    }
FuzzerInjectionPoint(21);
    const v21 = new C5(f4, a2, C0, a2);
FuzzerInjectionPoint(22);
    return v21;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f1(f1, C0);