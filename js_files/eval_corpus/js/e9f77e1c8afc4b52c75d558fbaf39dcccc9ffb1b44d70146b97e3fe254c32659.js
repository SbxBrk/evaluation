
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
new Float64Array(1598146476);
FuzzerInjectionPoint(4);
new f0(60);
FuzzerInjectionPoint(5);
new Int8Array(4096);
FuzzerInjectionPoint(6);
const v14 = [1.0];
FuzzerInjectionPoint(7);
function f15() {
FuzzerInjectionPoint(8);
    const v16 = [536870912,4];
FuzzerInjectionPoint(9);
    v16[7] = v16;
FuzzerInjectionPoint(10);
    try {
FuzzerInjectionPoint(11);
        let v17 = undefined;
FuzzerInjectionPoint(12);
        v17 = v14;
FuzzerInjectionPoint(13);
    } catch(e18) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    new Array();
FuzzerInjectionPoint(16);
    v16[7];
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f15();
FuzzerInjectionPoint(19);
f15();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f15);
FuzzerInjectionPoint(21);
f15();
FuzzerInjectionPoint(22);
function f24() {
FuzzerInjectionPoint(23);
    function f25(a26) {
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    function f27(a28, a29, a30) {
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    class C31 {

        constructor(a33, a34) {
FuzzerInjectionPoint(29);
        }

    }
FuzzerInjectionPoint(31);
}