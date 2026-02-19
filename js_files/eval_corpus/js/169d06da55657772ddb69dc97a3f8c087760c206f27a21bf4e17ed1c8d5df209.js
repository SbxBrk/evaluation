
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    WeakMap.__proto__;
FuzzerInjectionPoint(3);
    let v5 = -7;
FuzzerInjectionPoint(4);
    a2--;
FuzzerInjectionPoint(5);
    Math.atanh(v5);
FuzzerInjectionPoint(6);
    ++v5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
class C11 {

    static e;

    #g = f1;

}
FuzzerInjectionPoint(13);
class C12 extends C11 {

    constructor(a14, a15) {
FuzzerInjectionPoint(15);
        super();
FuzzerInjectionPoint(16);
    }

    b;

}
FuzzerInjectionPoint(19);
new C12();
FuzzerInjectionPoint(20);
function f17(a18, a19) {
FuzzerInjectionPoint(21);
    ([4,-61572,9,1957989437,1073741824,128,-2]).pop();
FuzzerInjectionPoint(22);
    for (let v23 = 0; v23 < 5; v23++) {
FuzzerInjectionPoint(23);
        Int32Array in [];
FuzzerInjectionPoint(24);
        Int32Array instanceof C11;
FuzzerInjectionPoint(25);
        const v29 = Symbol.dispose;
FuzzerInjectionPoint(26);
        const v31 = {

            [v29]() {
FuzzerInjectionPoint(28);
            },

        };
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f17();
FuzzerInjectionPoint(33);
f17();
FuzzerInjectionPoint(34);
f17(f17);