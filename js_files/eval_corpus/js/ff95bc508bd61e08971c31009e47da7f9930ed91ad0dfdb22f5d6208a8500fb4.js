
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        return f4;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C5 {

        constructor(a7, a8, a9, a10) {
FuzzerInjectionPoint(8);
            const v11 = this.constructor;
FuzzerInjectionPoint(9);
            let {...v12} = v0;
FuzzerInjectionPoint(10);
            try { new v11(v0); } catch (e) {}
FuzzerInjectionPoint(11);
            this.constructor = f4;
FuzzerInjectionPoint(12);
            const v14 = this.constructor;
FuzzerInjectionPoint(13);
            let v15;
FuzzerInjectionPoint(14);
            try { v15 = new v14(); } catch (e) {}
FuzzerInjectionPoint(15);
            v15.length;

        }

    }
FuzzerInjectionPoint(18);
    const v17 = new C5(C5, v0, f1, f4);
FuzzerInjectionPoint(19);
    return v17;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f1(v0, v0);