
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

}
FuzzerInjectionPoint(5);
function f2(a3, a4) {
FuzzerInjectionPoint(6);
    const v10 = {

        c: C1,

        [a3](a6, a7, a8, a9) {
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
([171260.72483048798,-1.0,1.5757540821742578e+308,-6.9440018870925595,0.5644057724267428,6.928324867534705,0.7740005607149084,-1000000000000.0,-1.7976931348623157e+308,4.0]).findLast(f2);