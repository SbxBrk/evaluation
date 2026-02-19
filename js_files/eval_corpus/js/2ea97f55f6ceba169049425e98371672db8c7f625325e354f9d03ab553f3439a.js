
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return a2;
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
            Array(122);
FuzzerInjectionPoint(12);
            let v16;
FuzzerInjectionPoint(13);
            try { v16 = new v12(f3); } catch (e) {}
FuzzerInjectionPoint(14);
            function f17(a18, a19, a20) {
FuzzerInjectionPoint(15);
                [-13,-1024,7,-9007199254740991,256];
FuzzerInjectionPoint(16);
                function F22(a24, a25) {
FuzzerInjectionPoint(17);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
                }
FuzzerInjectionPoint(19);
                function f26() {
FuzzerInjectionPoint(20);
                    for (let v27 = 0; v27 < 5; v27++) {
FuzzerInjectionPoint(21);
                        function f28() {
FuzzerInjectionPoint(22);
                            typeof F22;
FuzzerInjectionPoint(23);
                            return v27;
FuzzerInjectionPoint(24);
                        }
FuzzerInjectionPoint(25);
                    }
FuzzerInjectionPoint(26);
                }
FuzzerInjectionPoint(27);
            }
FuzzerInjectionPoint(28);
            v16.length;
FuzzerInjectionPoint(29);
        }

    }
FuzzerInjectionPoint(31);
    const v31 = new C4();
FuzzerInjectionPoint(32);
    return v31;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f0();