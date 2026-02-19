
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
            function f10() {
FuzzerInjectionPoint(8);
                `source${""}isExtensible`;
FuzzerInjectionPoint(9);
                return SharedArrayBuffer(1453, { maxByteLength: 1453 });
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            const v18 = this.constructor;
FuzzerInjectionPoint(12);
            try { new v18(a8); } catch (e) {}
FuzzerInjectionPoint(13);
            this.constructor = f3;
FuzzerInjectionPoint(14);
            const v20 = this.constructor;
FuzzerInjectionPoint(15);
            let v21;
FuzzerInjectionPoint(16);
            try { v21 = new v20(); } catch (e) {}
FuzzerInjectionPoint(17);
            v21.length;
FuzzerInjectionPoint(18);
        }

    }
FuzzerInjectionPoint(20);
    new C4();
FuzzerInjectionPoint(21);
    return f0;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f0(f0, f0);