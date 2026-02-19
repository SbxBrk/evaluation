
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const t1 = [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0];
FuzzerInjectionPoint(3);
    delete t1[128];
FuzzerInjectionPoint(4);
    const v8 = {

        valueOf(a4) {
FuzzerInjectionPoint(6);
            for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(7);
                try { ("toSorted").match(...v6); } catch (e) {}
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            return f0;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    v8.valueOf(v8, f0);
FuzzerInjectionPoint(13);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(14);
        class C12 extends WeakMap {

        }
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return f0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
const v17 = this.d8.debugger;
FuzzerInjectionPoint(22);
v17.disable();
FuzzerInjectionPoint(23);
v17.enable();