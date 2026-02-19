
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = [-5.3328991124504875e+305,1.1438510951056284e+308,1.7976931348623157e+308,-1000000.0,-1.834347376665825,629.2680033058446,-2.2250738585072014e-308,4.761415468154258,-994198.1406828042];
FuzzerInjectionPoint(3);
    class C6 {

    }
FuzzerInjectionPoint(5);
    function f7() {
FuzzerInjectionPoint(6);
        const v8 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(7);
        return v8.concat(...v5, ...v5, ...v8, v5);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    C6.valueOf = f7;
FuzzerInjectionPoint(10);
    C6.valueOf();
FuzzerInjectionPoint(11);
    return C6;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v11 = f2("9", "9");
FuzzerInjectionPoint(14);
f2(v11, v11);
FuzzerInjectionPoint(15);
function f21(a22, a23) {
FuzzerInjectionPoint(16);
    a23?.[148].toReversed();
FuzzerInjectionPoint(17);
    return f21;
FuzzerInjectionPoint(18);
}