
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = 10000;
FuzzerInjectionPoint(3);
    function F2() {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v4 = new F2();
FuzzerInjectionPoint(7);
    const v5 = new F2();
FuzzerInjectionPoint(8);
    const v6 = new F2();
FuzzerInjectionPoint(9);
    let v7 = 1024n;
FuzzerInjectionPoint(10);
    class C8 extends F2 {

        static get PI() {
FuzzerInjectionPoint(12);
            v5.of();
FuzzerInjectionPoint(13);
        }

        constructor(a12, a13, a14) {
FuzzerInjectionPoint(15);
            super();
FuzzerInjectionPoint(16);
            try { a12(v6); } catch (e) {}
FuzzerInjectionPoint(17);
        }

    }
FuzzerInjectionPoint(19);
    const v16 = new C8();
FuzzerInjectionPoint(20);
    function F17(a19, a20, a21, a22) {
FuzzerInjectionPoint(21);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    const v23 = /(?:ab)?/mdvgy;
FuzzerInjectionPoint(24);
    const v24 = /05[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf](?<!a)a\s+/ug;
FuzzerInjectionPoint(25);
    function f25() {
FuzzerInjectionPoint(26);
        let v26 = "endsWith";
FuzzerInjectionPoint(27);
        ({"h":v7,"length":v26,} = v26);
FuzzerInjectionPoint(28);
        v1 ||= v26;
FuzzerInjectionPoint(29);
        v4.m(v16, F2, v4, F2, C8);
FuzzerInjectionPoint(30);
        Symbol = F17;
FuzzerInjectionPoint(31);
        return v26;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    function F29(a31) {
FuzzerInjectionPoint(34);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(35);
        delete this[v24];
FuzzerInjectionPoint(36);
        this.h = v23;
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    const v33 = new F29(F17);
FuzzerInjectionPoint(39);
    const v34 = new F29();
FuzzerInjectionPoint(40);
    class C35 {

        static n(a37, a38) {
FuzzerInjectionPoint(42);
            class C39 extends F29 {

                #a = v33;

                [v34] = a37;

            }
FuzzerInjectionPoint(46);
        }

    }
FuzzerInjectionPoint(48);
    const v41 = new Set();
FuzzerInjectionPoint(49);
    function f42() {
FuzzerInjectionPoint(50);
        v41[0];
FuzzerInjectionPoint(51);
        return f42;
FuzzerInjectionPoint(52);
    }
FuzzerInjectionPoint(53);
    return f0;
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
f0();
FuzzerInjectionPoint(56);
f0();
FuzzerInjectionPoint(57);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(58);
f0();