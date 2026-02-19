
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        for (let v2 = 0; v2 < 32; v2++) {
FuzzerInjectionPoint(4);
            const v4 = this.setTimeout;
FuzzerInjectionPoint(5);
            v4(v4, v4);
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return f1;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v6 = f1();
FuzzerInjectionPoint(10);
    f1();
FuzzerInjectionPoint(11);
    const v9 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
    function f10(a11, a12) {
FuzzerInjectionPoint(13);
        v6();
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    v9.toString = f10;
FuzzerInjectionPoint(16);
    class C14 extends Set {

        [v9] = v9;

    }
FuzzerInjectionPoint(19);
    const v15 = {};
FuzzerInjectionPoint(20);
}