
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    function f4(a5) {
FuzzerInjectionPoint(3);
        return f3;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f4();
FuzzerInjectionPoint(6);
    return f4();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
new Int16Array();
FuzzerInjectionPoint(11);
function f14() {
FuzzerInjectionPoint(12);
    function f17() {
FuzzerInjectionPoint(13);
        ["-10","-10"];
FuzzerInjectionPoint(14);
        function f19(a20, a21, a22) {
FuzzerInjectionPoint(15);
            a21 ?? a21;
FuzzerInjectionPoint(16);
            -0.0 != -0.0;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        const v26 = f19();
FuzzerInjectionPoint(19);
        v26 || v26;
FuzzerInjectionPoint(20);
        f19();
FuzzerInjectionPoint(21);
        const v33 = {

            [undefined](a31, a32) {
FuzzerInjectionPoint(23);
            },

        };
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    f17();
FuzzerInjectionPoint(27);
    const v35 = f17();
FuzzerInjectionPoint(28);
    v35 ?? v35;
FuzzerInjectionPoint(29);
    constructor(constructor);
FuzzerInjectionPoint(30);
    function f42(a43) {
FuzzerInjectionPoint(31);
        class C44 {

        }
FuzzerInjectionPoint(33);
        let v46 = 256;
FuzzerInjectionPoint(34);
        v46++;
FuzzerInjectionPoint(35);
        for (let i50 = 0, i51 = 10;

            (() => {
FuzzerInjectionPoint(37);
                const v52 = i50 < i51;
FuzzerInjectionPoint(38);
                v52 || v52;
FuzzerInjectionPoint(39);
                return v52;
FuzzerInjectionPoint(40);
            })();

            (() => {
FuzzerInjectionPoint(42);
                i50++ >= "x2Ik";
FuzzerInjectionPoint(43);
                function F58(a60, a61, a62, a63) {
FuzzerInjectionPoint(44);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(45);
                }
FuzzerInjectionPoint(46);
                new F58(268435441, C44, Uint16Array, v46);
FuzzerInjectionPoint(47);
            })()) {
FuzzerInjectionPoint(48);
        }
FuzzerInjectionPoint(49);
    }
FuzzerInjectionPoint(50);
    f42(f42(Uint16Array));
FuzzerInjectionPoint(51);
    class C69 {

    }
FuzzerInjectionPoint(53);
    function f70(a71) {
FuzzerInjectionPoint(54);
        this.Map.set;
FuzzerInjectionPoint(55);
        const v75 = this.console;
FuzzerInjectionPoint(56);
        try { v75.dir(); } catch (e) {}
FuzzerInjectionPoint(57);
        let v77;
FuzzerInjectionPoint(58);
        try { v77 = v75.context(); } catch (e) {}
FuzzerInjectionPoint(59);
        v77.profile(C69);
FuzzerInjectionPoint(60);
        return a71;
FuzzerInjectionPoint(61);
    }
FuzzerInjectionPoint(62);
    f70();
FuzzerInjectionPoint(63);
    Math.fround(5429);
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
f14();
FuzzerInjectionPoint(66);
f14();
FuzzerInjectionPoint(67);
%OptimizeFunctionOnNextCall(f14);
FuzzerInjectionPoint(68);
f14();