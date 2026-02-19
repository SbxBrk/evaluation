
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    set d(a2) {
FuzzerInjectionPoint(3);
        function f3() {
FuzzerInjectionPoint(4);
            const v4 = [-350930322,142083992,18617,-4294967297,-1155902319];
FuzzerInjectionPoint(5);
            return v4["indexOf"](v4, "indexOf");
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
        function f9(a10, a11) {
FuzzerInjectionPoint(9);
            %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
            f3();
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        v8.toString = f9;
FuzzerInjectionPoint(13);
        class C13 extends Set {

            [v8] = v8;

        }
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
const v14 = new C0();
FuzzerInjectionPoint(19);
const v15 = new C0();
FuzzerInjectionPoint(20);
function f16(a17, a18, a19, a20) {
FuzzerInjectionPoint(21);
    a17.d = a17;
FuzzerInjectionPoint(22);
    return a19;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f16(v14);
FuzzerInjectionPoint(25);
f16(v15);