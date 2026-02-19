
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    get h() {
FuzzerInjectionPoint(3);
        let v5;
FuzzerInjectionPoint(4);
        try { v5 = ("callee").charAt(-4294967295); } catch (e) {}
FuzzerInjectionPoint(5);
        function f6() {
FuzzerInjectionPoint(6);
            return -5.0;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return v5;
FuzzerInjectionPoint(9);
    }

    #h = "callee";

}
FuzzerInjectionPoint(12);
const v7 = new C3();
FuzzerInjectionPoint(13);
let v8;
FuzzerInjectionPoint(14);
try { v8 = v7(C3, "callee"); } catch (e) {}
FuzzerInjectionPoint(15);
[338.93046611241016,5.0,702.6017939148701,-1e-15];
FuzzerInjectionPoint(16);
function f10() {
FuzzerInjectionPoint(17);
    const v14 = {

        ..."-971541597",

        get f() {
FuzzerInjectionPoint(20);
            return f10;
FuzzerInjectionPoint(21);
        },

    };
FuzzerInjectionPoint(23);
    return -998670.1038658428;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
class C15 {

}
FuzzerInjectionPoint(27);
class C16 {

    static set h(a18) {
FuzzerInjectionPoint(29);
    }

    static 2597613627 = C15;

}
FuzzerInjectionPoint(32);
for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(33);
    C16["p" + v19] = v19;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
let v22 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(36);
Symbol.for(v8);