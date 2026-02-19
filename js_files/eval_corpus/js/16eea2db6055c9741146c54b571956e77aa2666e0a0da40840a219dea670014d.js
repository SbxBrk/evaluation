
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 10;

    i3;

    (() => {
FuzzerInjectionPoint(4);
        const v9 = new Uint8Array(4096);
FuzzerInjectionPoint(5);
        const v11 = [12,12];
FuzzerInjectionPoint(6);
        const v13 = Reflect.apply(v9.fill, v9, v11);
FuzzerInjectionPoint(7);
        function f14() {
FuzzerInjectionPoint(8);
            return ([-689196.9022430313]).pop();
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        v13[Symbol.toPrimitive] = f14;
FuzzerInjectionPoint(11);
        const v23 = {

            toString(a20, a21) {
FuzzerInjectionPoint(13);
                a20[3071] = a20;
FuzzerInjectionPoint(14);
                a20.sort();
FuzzerInjectionPoint(15);
                return 4096;
FuzzerInjectionPoint(16);
            },

        };
FuzzerInjectionPoint(18);
        v23.toString(v9);
FuzzerInjectionPoint(19);
        i3--;
FuzzerInjectionPoint(20);
    })()) {
FuzzerInjectionPoint(21);
}