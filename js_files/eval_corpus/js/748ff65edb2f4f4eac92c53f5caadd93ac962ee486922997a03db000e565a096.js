
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    function F2() {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f4() {
FuzzerInjectionPoint(7);
        return f0;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v5 = v1.keys();
FuzzerInjectionPoint(10);
    function f6(a7, a8) {
FuzzerInjectionPoint(11);
        return F2;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    v5.toString = f6;
FuzzerInjectionPoint(14);
    const v9 = [NaN,0.7158229625877318,Infinity,-714130.8683171929,3.0,89.88312061607235,1000000000000.0,Infinity];
FuzzerInjectionPoint(15);
    const v10 = `
FuzzerInjectionPoint(16);
        try {
FuzzerInjectionPoint(17);
            function f11(a12, a13) {
FuzzerInjectionPoint(18);
                return f4;
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
        } catch(e14) {
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
    `;
FuzzerInjectionPoint(23);
    eval(v10);
FuzzerInjectionPoint(24);
    v9.concat();
FuzzerInjectionPoint(25);
    class C18 {

    }
FuzzerInjectionPoint(27);
    class C20 extends Date {

    }
FuzzerInjectionPoint(29);
    class C21 {

    }
FuzzerInjectionPoint(31);
    function f22(a23, a24, a25) {
FuzzerInjectionPoint(32);
        return a24;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    return v9;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f0();
FuzzerInjectionPoint(37);
f0();
FuzzerInjectionPoint(38);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(39);
f0();