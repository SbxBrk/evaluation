
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    const v6 = a4.isPrototypeOf(a4);
FuzzerInjectionPoint(5);
    function f7() {
FuzzerInjectionPoint(6);
        return 1.0;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v9 = v6[/./mudsgy];
FuzzerInjectionPoint(9);
    new Uint8Array(1);
FuzzerInjectionPoint(10);
    new Float64Array(5);
FuzzerInjectionPoint(11);
    const v16 = new Uint8ClampedArray(v9, 1, a4);
FuzzerInjectionPoint(12);
    const v18 = new Map(v16);
FuzzerInjectionPoint(13);
    v18.values();
FuzzerInjectionPoint(14);
    const v20 = [v18,Map,v18];
FuzzerInjectionPoint(15);
    v20[5] = v20;
FuzzerInjectionPoint(16);
    const v21 = [v20,v20,Map];
FuzzerInjectionPoint(17);
    const v22 = /0s4L/usy;
FuzzerInjectionPoint(18);
    Math.g = Math;
FuzzerInjectionPoint(19);
    function f24(a25, a26, a27, a28) {
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f24(1.0);
FuzzerInjectionPoint(22);
    Math.log2(v22);
FuzzerInjectionPoint(23);
    [f7,Map,v21,v22,v20];
FuzzerInjectionPoint(24);
    const v32 = {};
FuzzerInjectionPoint(25);
    const v33 = [6.1263446720506956,-959.7779102570014,-797791.3338856027,2.0,0.8739948318279647,-812.4268816574852,-5.0,-5.0];
FuzzerInjectionPoint(26);
    function f34() {
FuzzerInjectionPoint(27);
        Array[103] = v33;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
class C36 {

    constructor(a38, a39) {
FuzzerInjectionPoint(32);
        this.e(a38);
FuzzerInjectionPoint(33);
        f3(this);
FuzzerInjectionPoint(34);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(35);
    }

    e = f3;

}
FuzzerInjectionPoint(38);
new C36(C2);
FuzzerInjectionPoint(39);
new C36(C2);