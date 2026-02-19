
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [Float32Array,Float32Array,Float32Array,Float32Array];
FuzzerInjectionPoint(2);
let v5 = [,[Int16Array,Int16Array,Int16Array,Int16Array,Int16Array]];
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    let v7 = [536870912,4];
FuzzerInjectionPoint(5);
    function f8() {
FuzzerInjectionPoint(6);
        return f8;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    try {
FuzzerInjectionPoint(9);
        const v9 = f8();
FuzzerInjectionPoint(10);
        const v10 = v5[1];
FuzzerInjectionPoint(11);
        v10[Symbol] = f8;
FuzzerInjectionPoint(12);
        const v13 = new Int16Array(5);
FuzzerInjectionPoint(13);
        function f14() {
FuzzerInjectionPoint(14);
            return f6;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        function f15() {
FuzzerInjectionPoint(17);
            return Symbol;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        function f16() {
FuzzerInjectionPoint(20);
            return f15;
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        class C17 extends f16 {

        }
FuzzerInjectionPoint(24);
        const v18 = new C17();
FuzzerInjectionPoint(25);
        v18.length = v18;
FuzzerInjectionPoint(26);
        v18.length = v18;
FuzzerInjectionPoint(27);
        function f19() {
FuzzerInjectionPoint(28);
            return Int16Array;
FuzzerInjectionPoint(29);
        }
FuzzerInjectionPoint(30);
        function f20(a21, a22, a23, a24) {
FuzzerInjectionPoint(31);
        }
FuzzerInjectionPoint(32);
        function f25() {
FuzzerInjectionPoint(33);
            return undefined;
FuzzerInjectionPoint(34);
        }
FuzzerInjectionPoint(35);
        function f26() {
FuzzerInjectionPoint(36);
            return C17;
FuzzerInjectionPoint(37);
        }
FuzzerInjectionPoint(38);
        [v7,Float32Array,f8,v7] = v13;
FuzzerInjectionPoint(39);
        const v28 = [v9];
FuzzerInjectionPoint(40);
        Reflect.apply(v3.forEach, v10, v28);
FuzzerInjectionPoint(41);
        --v5;
FuzzerInjectionPoint(42);
    } catch(e32) {
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    v7[1];
FuzzerInjectionPoint(45);
    return f8;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
f6();
FuzzerInjectionPoint(48);
f6();
FuzzerInjectionPoint(49);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(50);
f6();