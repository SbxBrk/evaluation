
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new WeakSet();
FuzzerInjectionPoint(2);
for (let [i9, i10] = (() => {
FuzzerInjectionPoint(3);
        10 - 10;
FuzzerInjectionPoint(4);
        return [0, 10];
FuzzerInjectionPoint(5);
    })();

    i9 != i9, i9;

    ) {
FuzzerInjectionPoint(8);
    i10--;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new Uint8Array();
FuzzerInjectionPoint(11);
new Int32Array();
FuzzerInjectionPoint(12);
new Float32Array();
FuzzerInjectionPoint(13);
function f23() {
FuzzerInjectionPoint(14);
    class C24 {

    }
FuzzerInjectionPoint(16);
    function f25() {
FuzzerInjectionPoint(17);
        const v26 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(18);
        v26.keys();
FuzzerInjectionPoint(19);
        for (let v28 = 0; v28 < 5; v28++) {
FuzzerInjectionPoint(20);
            v28 + v28;
FuzzerInjectionPoint(21);
            function f30(a31, a32, a33) {
FuzzerInjectionPoint(22);
                function f34(a35) {
FuzzerInjectionPoint(23);
                    const v38 = new WeakMap();
FuzzerInjectionPoint(24);
                    class C39 {

                        constructor(a41, a42) {
FuzzerInjectionPoint(26);
                            v38.set(v38);
FuzzerInjectionPoint(27);
                        }

                    }
FuzzerInjectionPoint(29);
                    new C39();
FuzzerInjectionPoint(30);
                    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(31);
                    return WeakMap;
FuzzerInjectionPoint(32);
                }
FuzzerInjectionPoint(33);
                f34();
FuzzerInjectionPoint(34);
                f34(f30);
FuzzerInjectionPoint(35);
                f34();
FuzzerInjectionPoint(36);
            }
FuzzerInjectionPoint(37);
            f30();
FuzzerInjectionPoint(38);
            v26 + v26;
FuzzerInjectionPoint(39);
            v26 || v26;
FuzzerInjectionPoint(40);
        }
FuzzerInjectionPoint(41);
        try { Reflect.getPrototypeOf(); } catch (e) {}
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    f25();
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f23();
FuzzerInjectionPoint(46);
%OptimizeMaglevOnNextCall(f23);