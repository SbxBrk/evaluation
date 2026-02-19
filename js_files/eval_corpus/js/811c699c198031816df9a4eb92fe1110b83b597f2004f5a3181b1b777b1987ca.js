
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C1 extends f0 {

}
FuzzerInjectionPoint(5);
const v3 = new BigUint64Array();
FuzzerInjectionPoint(6);
class C5 {

}
FuzzerInjectionPoint(8);
function f6() {
FuzzerInjectionPoint(9);
    class C7 {

    }
FuzzerInjectionPoint(11);
    let v8 = -43764n;
FuzzerInjectionPoint(12);
    class C9 {

    }
FuzzerInjectionPoint(14);
    const v10 = new C9();
FuzzerInjectionPoint(15);
    function f11() {
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    function f12() {
FuzzerInjectionPoint(18);
        C1[16] = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(19);
        ({"buffer":v8,"byteOffset":C5,"length":C7,} = v3);
FuzzerInjectionPoint(20);
        Reflect.construct(f11, [], Float32Array);
FuzzerInjectionPoint(21);
        for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(22);
            v10.a = v17;
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    f12();
FuzzerInjectionPoint(26);
    %OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f6();
FuzzerInjectionPoint(29);
f6();
FuzzerInjectionPoint(30);
f6();