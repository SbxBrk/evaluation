
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    a4.name = a4;
FuzzerInjectionPoint(6);
    a5.name;
FuzzerInjectionPoint(7);
    function f7() {
FuzzerInjectionPoint(8);
        const v12 = {

            ["p"](a10, a11) {
FuzzerInjectionPoint(10);
            },

        };
FuzzerInjectionPoint(12);
        v12[0] = v12;
FuzzerInjectionPoint(13);
        return v12;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    const v13 = f7();
FuzzerInjectionPoint(16);
    v13[0] = v13;
FuzzerInjectionPoint(17);
    class C14 extends f7 {

    }
FuzzerInjectionPoint(19);
    new C14();
FuzzerInjectionPoint(20);
    C14[6] = C14;
FuzzerInjectionPoint(21);
    const v16 = new C14();
FuzzerInjectionPoint(22);
    function F17(a19, a20, a21) {
FuzzerInjectionPoint(23);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
        a20.b = a20;
FuzzerInjectionPoint(25);
        a20[7] = a20;
FuzzerInjectionPoint(26);
        class C22 {

            #d;

        }
FuzzerInjectionPoint(29);
        const v23 = new C22();
FuzzerInjectionPoint(30);
        const v24 = v23?.constructor;
FuzzerInjectionPoint(31);
        try { new v24(); } catch (e) {}
FuzzerInjectionPoint(32);
        const v26 = v23.constructor;
FuzzerInjectionPoint(33);
        v26.prototype;
FuzzerInjectionPoint(34);
        const v28 = new v26();
FuzzerInjectionPoint(35);
        const v29 = v28?.constructor;
FuzzerInjectionPoint(36);
        try { new v29(); } catch (e) {}
FuzzerInjectionPoint(37);
        const v31 = new C22();
FuzzerInjectionPoint(38);
        const v32 = v31?.constructor;
FuzzerInjectionPoint(39);
        try { new v32(); } catch (e) {}
FuzzerInjectionPoint(40);
        v31.propertyIsEnumerable();
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
    new F17(C14, f7);
FuzzerInjectionPoint(43);
    const v36 = new F17(f7, v13);
FuzzerInjectionPoint(44);
    const v37 = new F17(v36, v16);
FuzzerInjectionPoint(45);
    v37.length = v37;
FuzzerInjectionPoint(46);
    a5[16] = 3;
FuzzerInjectionPoint(47);
    a4[16] = a4;
FuzzerInjectionPoint(48);
    a5[16];
FuzzerInjectionPoint(49);
    a5[16] = a5;
FuzzerInjectionPoint(50);
    a4[16] = a4;
FuzzerInjectionPoint(51);
    return f3;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
const v39 = f3(C2, C2);
FuzzerInjectionPoint(54);
v39(v0, C2);
FuzzerInjectionPoint(55);
class C41 {

    constructor(a43, a44) {
FuzzerInjectionPoint(57);
        f3(this, f3);
FuzzerInjectionPoint(58);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(59);
        f3(this, f3);
FuzzerInjectionPoint(60);
    }

}
FuzzerInjectionPoint(62);
new C41(f3, v39);