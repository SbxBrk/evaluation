
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        function f2(a3, a4) {
FuzzerInjectionPoint(4);
            return a3;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        function f5() {
FuzzerInjectionPoint(7);
            return f2;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        Math.log10(-65536);
FuzzerInjectionPoint(10);
        const v10 = new Date();
FuzzerInjectionPoint(11);
        v10.setUTCSeconds();
FuzzerInjectionPoint(12);
        ("bigint").trimEnd.name.localeCompare()?.constructor;
FuzzerInjectionPoint(13);
        function f17(a18, a19) {
FuzzerInjectionPoint(14);
            return Date;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f17);
FuzzerInjectionPoint(17);
        const v24 = new Int32Array(127);
FuzzerInjectionPoint(18);
        const v25 = {};
FuzzerInjectionPoint(19);
        new Uint32Array(v24);
FuzzerInjectionPoint(20);
        const v28 = {};
FuzzerInjectionPoint(21);
        class C29 {

        }
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    return f0;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);
d8.test.verifySourcePositions(f0);