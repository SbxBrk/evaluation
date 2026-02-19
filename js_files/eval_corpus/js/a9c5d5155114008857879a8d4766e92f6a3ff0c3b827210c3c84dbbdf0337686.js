
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4() {
FuzzerInjectionPoint(2);
    return 4294967297;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = [10,10];
FuzzerInjectionPoint(5);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(6);
    function F12(a14) {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    class C15 {

    }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v16 = f8();
FuzzerInjectionPoint(13);
function f17(a18, a19, a20) {
FuzzerInjectionPoint(14);
    const v21 = new f4();
FuzzerInjectionPoint(15);
    [f4,v21,[-4294967296,-4294967296,v5,BigUint64Array]];
FuzzerInjectionPoint(16);
    const v26 = !(a20 >>> a20);
FuzzerInjectionPoint(17);
    v26 + v26;
FuzzerInjectionPoint(18);
    return v16;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f17();
FuzzerInjectionPoint(21);
const v29 = f17();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f17);
FuzzerInjectionPoint(23);
f17(3916, v29, 3916);