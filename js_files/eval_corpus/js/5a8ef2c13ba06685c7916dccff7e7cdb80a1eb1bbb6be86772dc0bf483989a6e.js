
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-4294967297,1000];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        return a2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C5 {

        constructor(a7, a8, a9, a10) {
FuzzerInjectionPoint(8);
            switch (v0) {

            }
FuzzerInjectionPoint(10);
            const v11 = this.constructor;
FuzzerInjectionPoint(11);
            try { new v11(); } catch (e) {}
FuzzerInjectionPoint(12);
            this.constructor = f4;
FuzzerInjectionPoint(13);
            const v13 = this.constructor;
FuzzerInjectionPoint(14);
            let v14;
FuzzerInjectionPoint(15);
            try { v14 = v13(v13, f1); } catch (e) {}
FuzzerInjectionPoint(16);
            v14.length;
FuzzerInjectionPoint(17);
        }

    }
FuzzerInjectionPoint(19);
    new C5();
FuzzerInjectionPoint(20);
    return v0;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f1(f1);