
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-4294967296,10000,-65535,-65535,-2147483649,268435439,-536870912,268435441];
FuzzerInjectionPoint(2);
new Array(7);
FuzzerInjectionPoint(3);
new Float32Array(64);
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    const v10 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(6);
    function f11(a12) {
FuzzerInjectionPoint(7);
        return 1000000000000.0;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    v10[Symbol.toPrimitive] = f11;
FuzzerInjectionPoint(10);
    v10[0] = v10;
FuzzerInjectionPoint(11);
    ("function").lastIndexOf();
FuzzerInjectionPoint(12);
    v10[0] = v10;
FuzzerInjectionPoint(13);
    return f7;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f7();
FuzzerInjectionPoint(16);
f7();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(18);
f7();
FuzzerInjectionPoint(19);
new Uint32Array(64);
FuzzerInjectionPoint(20);
class C29 {

    [15591];

    3 = NaN;

}
FuzzerInjectionPoint(24);
C29[15591] = C29;
FuzzerInjectionPoint(25);
C29[3] = C29;
FuzzerInjectionPoint(26);
C29[15591] = C29;
FuzzerInjectionPoint(27);
function f35() {
FuzzerInjectionPoint(28);
    class C36 {

    }
FuzzerInjectionPoint(30);
    const v37 = new C36();
FuzzerInjectionPoint(31);
    function f39() {
FuzzerInjectionPoint(32);
        class C41 {

            [v37] = undefined;

            static [Float32Array] = f39;

        }
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    for (let v42 = 0; v42 < 5; v42++) {
FuzzerInjectionPoint(38);
        ([Infinity]).unshift(4);
FuzzerInjectionPoint(39);
        function f46() {
FuzzerInjectionPoint(40);
            return f46;
FuzzerInjectionPoint(41);
        }
FuzzerInjectionPoint(42);
        const v48 = new C29();
FuzzerInjectionPoint(43);
        v48[15591];
FuzzerInjectionPoint(44);
        const v53 = new Uint32Array(2175);
FuzzerInjectionPoint(45);
        [v53];
FuzzerInjectionPoint(46);
        new Float32Array(v37, -65519, 2175);
FuzzerInjectionPoint(47);
    }
FuzzerInjectionPoint(48);
    return f35;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
f35();
FuzzerInjectionPoint(51);
const v57 = f35();
FuzzerInjectionPoint(52);
%OptimizeMaglevOnNextCall(f35);
FuzzerInjectionPoint(53);
v57();