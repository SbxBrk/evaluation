
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return f3;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C4 {

        constructor(a6, a7, a8, a9) {
FuzzerInjectionPoint(7);
            const v10 = this.constructor;
FuzzerInjectionPoint(8);
            try { new v10(); } catch (e) {}
FuzzerInjectionPoint(9);
            this.constructor = f3;
FuzzerInjectionPoint(10);
            const v12 = this.constructor;
FuzzerInjectionPoint(11);
            let v13;
FuzzerInjectionPoint(12);
            try { v13 = new v12(f3); } catch (e) {}
FuzzerInjectionPoint(13);
            async function f15(a16, a17, a18) {
FuzzerInjectionPoint(14);
                return (await Set).call();
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            v13.length;

        }

    }
FuzzerInjectionPoint(19);
    const v22 = new C4();
FuzzerInjectionPoint(20);
    return v22;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f0(f0, f0);