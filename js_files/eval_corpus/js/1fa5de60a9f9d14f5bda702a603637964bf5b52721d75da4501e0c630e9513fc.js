
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
const t0 = 1000;
FuzzerInjectionPoint(3);
t0(1000, 1000, 1000, 1000);
FuzzerInjectionPoint(4);
} catch (e) {}
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    function f6() {
FuzzerInjectionPoint(7);
        return a4;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    class C7 {

        constructor(a9, a10, a11, a12) {
FuzzerInjectionPoint(11);
            const v13 = this.constructor;
FuzzerInjectionPoint(12);
            try { new v13(v13, undefined, C7); } catch (e) {}
FuzzerInjectionPoint(13);
            this.constructor = f6;
FuzzerInjectionPoint(14);
            const v15 = this.constructor;
FuzzerInjectionPoint(15);
            let v16;
FuzzerInjectionPoint(16);
            try { v16 = v15(); } catch (e) {}
FuzzerInjectionPoint(17);
            function f17(a18, a19, a20) {
FuzzerInjectionPoint(18);
                let {...v21} = undefined;
FuzzerInjectionPoint(19);
                return v21;
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            v16.length;
FuzzerInjectionPoint(22);
        }

    }
FuzzerInjectionPoint(24);
    new C7();
FuzzerInjectionPoint(25);
    return f3;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f3(f3);