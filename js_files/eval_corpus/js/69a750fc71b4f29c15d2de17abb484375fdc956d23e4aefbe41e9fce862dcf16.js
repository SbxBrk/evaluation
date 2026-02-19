
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5, a6) {
FuzzerInjectionPoint(3);
        function f7() {
FuzzerInjectionPoint(4);
            a4 | a4;
FuzzerInjectionPoint(5);
            const v9 = new Uint32Array(a4, a4);
FuzzerInjectionPoint(6);
            const v10 = v9.entries();
FuzzerInjectionPoint(7);
            try { v10.every(this); } catch (e) {}
FuzzerInjectionPoint(8);
            const v12 = v10.next();
FuzzerInjectionPoint(9);
            function F13(a15, a16) {
FuzzerInjectionPoint(10);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
                this.constructor;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            new F13();
FuzzerInjectionPoint(14);
            new F13();
FuzzerInjectionPoint(15);
            class C20 {

            }
FuzzerInjectionPoint(17);
            v12.value = v12;
FuzzerInjectionPoint(18);
            return f7;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        const v21 = f7();
FuzzerInjectionPoint(21);
        f7();
FuzzerInjectionPoint(22);
        const v23 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(23);
        function f24(a25, a26) {
FuzzerInjectionPoint(24);
            %OptimizeFunctionOnNextCall(v21);
FuzzerInjectionPoint(25);
            v21();
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        v23.toString = f24;
FuzzerInjectionPoint(28);
        class C28 extends Set {

            [v23] = v23;

        }
FuzzerInjectionPoint(31);
    }

}
FuzzerInjectionPoint(33);
new C2();